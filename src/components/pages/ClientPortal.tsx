import { useState, useEffect, FormEvent } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  FileSpreadsheet,
  FileText,
  DollarSign,
  Bell,
  Clock,
  KeyRound,
  LogOut,
  User,
  Shield,
  Activity,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Download,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { PageType } from '../../types';

interface ClientPortalProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

// Client Portal Datatypes
interface PortalClient {
  id: string;
  name: string;
  industry: string;
  budget: string;
  created_at: string;
}

interface PortalProject {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'paused';
  description: string;
}

interface PortalDeliverable {
  id: string;
  projectId: string;
  title: string;
  status: 'pending' | 'in_progress' | 'ready' | 'approved';
  dueDate: string;
  fileUrl?: string;
}

interface PortalReport {
  id: string;
  title: string;
  month: string;
  leads: number;
  qualified: number;
  bookedCalls: number;
  conversionRate: number;
  cpl: number;
  roas: number;
  spend: number;
  revenue: number;
  summary: string;
  isPublished: boolean;
  created_at: string;
}

interface PortalInvoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
}

interface PortalAnnouncement {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

interface PortalCampaignMetric {
  id: string;
  channel: string;
  date: string;
  spend: number;
  leads: number;
  qualifiedLeads: number;
  revenue: number;
  clicks: number;
  impressions: number;
  notes?: string;
}

export default function ClientPortal({ onNavigate }: ClientPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [sessionToken, setSessionToken] = useState<string>('');
  const [clientProfile, setClientProfile] = useState<{ username: string; clientName: string; clientId: string; role: 'client_admin' | 'client_viewer' } | null>(null);

  // Login inputs
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Tab switcher State
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'projects' | 'metrics' | 'billing' | 'security'>('overview');

  // Payload states (Isolated database returns)
  const [clientInfo, setClientInfo] = useState<PortalClient | null>(null);
  const [projects, setProjects] = useState<PortalProject[]>([]);
  const [deliverables, setDeliverables] = useState<PortalDeliverable[]>([]);
  const [reports, setReports] = useState<PortalReport[]>([]);
  const [invoices, setInvoices] = useState<PortalInvoice[]>([]);
  const [announcements, setAnnouncements] = useState<PortalAnnouncement[]>([]);
  const [campaignMetrics, setCampaignMetrics] = useState<PortalCampaignMetric[]>([]);

  // Password modify state
  const [newPassword, setNewPassword] = useState('');
  const [passSuccess, setPassSuccess] = useState<string | null>(null);
  const [passError, setPassError] = useState<string | null>(null);

  // Check and restore on bootstrap
  useEffect(() => {
    restorePortalSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated && sessionToken) {
      fetchPortalData();
    }
  }, [isAuthenticated, sessionToken]);

  const restorePortalSession = async () => {
    const token = localStorage.getItem('themarklabs_client_token');
    if (token) {
      try {
        const response = await fetch('/api/client/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const result = await response.json();
        if (response.ok && result.authenticated) {
          setIsAuthenticated(true);
          setSessionToken(token);
          setClientProfile(result.user);
        } else {
          localStorage.removeItem('themarklabs_client_token');
        }
      } catch (err) {
        console.error('Error recovering client session state:', err);
      }
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/client/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Portal credentials validation failed.');
      }

      localStorage.setItem('themarklabs_client_token', result.token);
      setSessionToken(result.token);
      setClientProfile(result.user);
      setIsAuthenticated(true);
    } catch (err: any) {
      setLoginError(err.message || 'Error occurred during credentials check.');
    } finally {
      setIsLoading(false);
    }
  };

  const handeLockoutSignal = () => {
    localStorage.removeItem('themarklabs_client_token');
    setIsAuthenticated(false);
    setSessionToken('');
    setClientProfile(null);
    onNavigate('home');
  };

  const handlePortalLogout = async () => {
    try {
      await fetch('/api/client/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
    } catch (err) {
      console.warn('Logging out state cleaner...');
    }
    handeLockoutSignal();
  };

  const fetchPortalData = async () => {
    try {
      // 1. Fetch overview dataset
      const resOverview = await fetch('/api/client/overview', {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
      if (resOverview.status === 401) return handeLockoutSignal();

      if (resOverview.ok) {
        const data = await resOverview.json();
        setClientInfo(data.client);
        setProjects(data.projects);
        setDeliverables(data.deliverables);
        setReports(data.reports);
        setInvoices(data.invoices);
        setAnnouncements(data.announcements);
      }

      // 2. Fetch specific metric coordinates
      const resMetrics = await fetch('/api/client/metrics', {
        headers: { Authorization: `Bearer ${sessionToken}` }
      });
      if (resMetrics.ok) {
        setCampaignMetrics(await resMetrics.json());
      }
    } catch (err) {
      console.error('Error fetching portal snapshot:', err);
    }
  };

  const handlePasswordResetSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPassError(null);
    setPassSuccess(null);

    if (newPassword.trim().length < 6) {
      return setPassError('Minimum security requirement not met. Secure code must be 6 or more characters.');
    }

    try {
      const response = await fetch('/api/client/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`
        },
        body: JSON.stringify({ newPassword })
      });
      if (response.ok) {
        setPassSuccess('Dashboard access passphrase successfully updated! Keep this key secured.');
        setNewPassword('');
      } else {
        const errObj = await response.json();
        throw new Error(errObj.error || 'Server rejected credential amendments.');
      }
    } catch (err: any) {
      setPassError(err.message || 'Execution error.');
    }
  };

  // Metric visual transformations
  const totalSpend = campaignMetrics.reduce((acc, m) => acc + m.spend, 0);
  const totalLeads = campaignMetrics.reduce((acc, m) => acc + m.leads, 0);
  const totalQualified = campaignMetrics.reduce((acc, m) => acc + m.qualifiedLeads, 0);
  const totalRevenue = campaignMetrics.reduce((acc, m) => acc + m.revenue, 0);
  const cpaValue = totalLeads > 0 ? (totalSpend / totalLeads).toFixed(1) : '0';
  const roiMultiplier = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(2) : '0';

  // Format Recharts channel trends
  const formattedChartData = campaignMetrics.map(m => ({
    date: new Date(m.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    leads: m.leads,
    revenue: m.revenue,
    qualified: m.qualifiedLeads
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // RENDER CARD: AUTHENTICATION PORTAL (IF NOT LOGGED IN)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0c0c0c] px-6 text-[#FAFAF8] py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md card-glass-premium border-[#FF5F29]/25 p-8 rounded shadow-2xl relative"
        >
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF5F29]/20 via-[#FF5F29]/80 to-[#FF5F29]/20" />
          
          <div className="flex justify-between items-center mb-6">
            <span className="font-sans font-bold tracking-tighter text-md text-[#FAFAF8] flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#FF5F29] rounded-full inline-block animate-pulse"></span>
              THE MARK LABS
            </span>
            <span className="font-mono text-[9px] bg-[#FF5F29]/10 text-[#FF5F29] px-2 py-1 rounded tracking-wider uppercase font-bold">Client Hub</span>
          </div>

          <h2 className="font-serif text-2xl font-bold tracking-tight text-white mb-2">Secure Client Portal</h2>
          <p className="text-xs text-[#FAFAF8]/50 mb-7 leading-relaxed font-light">
            Authenticate using credentials shared during your onboarding strategy audit or contract activation block.
          </p>

          <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4 font-sans">
            {loginError && (
              <div className="text-xs text-red-400 bg-red-950/25 border border-red-500/20 p-3.5 rounded leading-relaxed">
                {loginError}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Portal Access Email / Username</label>
              <input
                type="text"
                placeholder="your.email@company.com"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] focus:ring-1 focus:ring-[#FF5F29] outline-none transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Portal Password Key</label>
              <input
                type="password"
                placeholder="••••••••"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] focus:ring-1 focus:ring-[#FF5F29] outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-3 h-11 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] text-white font-mono text-xs font-bold uppercase rounded cursor-pointer transition-all flex items-center justify-center tracking-widest"
            >
              {isLoading ? 'SIGNING IN...' : 'ACCESS INSIGHTS CONSOLE'}
            </button>
          </form>

          <div className="mt-8 pt-4 border-t border-[#fafaf8]/5 flex justify-between items-center text-xxs font-mono">
            <button onClick={() => onNavigate('home')} className="text-neutral-500 hover:text-white transition-all">
              &larr; Back to Main Site
            </button>
            <span className="text-[#333333]">|</span>
            <span className="text-neutral-600 flex items-center gap-1">
              <Lock className="w-3 h-3 text-[#FF5F29]" /> SECURE SSL ENCRYPTION
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  // RENDER WORKSPACE: LOGGED IN VIEW WITH PORTAL CABINET ACCESS
  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#FAFAF8] font-sans flex flex-col md:flex-row pt-[72px]">
      
      {/* PORTAL INTERNAL SIDE CONTROL RAIL */}
      <aside className="w-full md:w-64 bg-[#111111] border-[#fafaf8]/5 p-4 md:p-6 flex flex-col justify-between shrink-0 gap-4 md:gap-0 border-b md:border-b-0 md:border-r">
        <div className="flex flex-col gap-4 md:gap-6">
          
          {/* Active Partner profile */}
          <div className="bg-[#161616] border border-[#fafaf8]/5 p-3 md:p-4 rounded-sm flex items-start gap-2.5 md:gap-3">
            <div className="w-8 h-8 md:w-9 md:h-9 bg-[#FF5F29]/10 border border-[#FF5F29]/20 text-[#FF5F29] rounded flex items-center justify-center font-bold shrink-0 text-xs md:text-sm">
              {clientProfile?.clientName.substring(0, 2).toUpperCase() || 'P'}
            </div>
            <div className="truncate">
              <p className="font-mono text-[8px] md:text-[9px] uppercase tracking-wider text-[#6B6B6B]">Partner Account</p>
              <h3 className="text-xs md:text-sm font-bold text-neutral-200 mt-1 truncate leading-tight">{clientProfile?.clientName}</h3>
              <span className="inline-block mt-1 bg-emerald-500/10 text-emerald-400 text-[8px] font-mono px-1.5 py-0.5 rounded uppercase border border-emerald-500/15">
                {clientProfile?.role === 'client_admin' ? 'Co-owner' : 'Viewer'}
              </span>
            </div>
          </div>

          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none font-sans">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'overview' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Partner Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'reports' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Reviews & Reports</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'projects' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <Activity className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Campaign Track</span>
            </button>

            <button
              onClick={() => setActiveTab('metrics')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'metrics' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Live Telemetry</span>
            </button>

            <button
              onClick={() => setActiveTab('billing')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'billing' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Billings overview</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-2 md:gap-3.5 py-2 md:py-3 px-3 md:px-4 rounded transition-all text-[10px] md:text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                activeTab === 'security' ? 'bg-[#FF5F29] text-white' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Portal Keys</span>
            </button>
          </nav>

        </div>

        <div className="mt-4 md:mt-12 flex flex-row md:flex-col justify-between md:justify-start gap-4 md:gap-3 py-3 md:py-4 border-t border-[#fafaf8]/5">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-xxs font-mono text-neutral-500 hover:text-white transition-all text-left whitespace-nowrap"
          >
            <ExternalLink className="w-3 h-3 md:w-3.5 md:h-3.5" />
            <span>Go to visitor site</span>
          </button>
          
          <button
            onClick={handlePortalLogout}
            className="flex items-center gap-2 text-xxs font-mono text-[#FF5F29]/70 hover:text-[#FF5F29] hover:underline cursor-pointer text-left whitespace-nowrap"
          >
            <LogOut className="w-3 h-3 md:w-3.5 md:h-3.5" />
            <span>Secure Portal logout</span>
          </button>
        </div>
      </aside>

      {/* CORE WORK DESK FRAME */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 72px)' }}>
        
        {/* UPPER NOTIFICATION MARQUEE (FROM SYSTEM OWNER) */}
        {announcements.length > 0 && (
          <div className="mb-6 flex flex-col gap-2">
            {announcements.slice(0, 2).map(ann => (
              <div key={ann.id} className="bg-[#FF5F29]/5 border border-[#FF5F29]/15 p-4 rounded-sm flex gap-3 text-xs leading-relaxed font-sans text-neutral-300">
                <Bell className="w-4 h-4 text-[#FF5F29] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white mb-0.5 uppercase tracking-wide text-xxs">{ann.title}</h4>
                  <p>{ann.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* HEAD BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-white/5 mb-8 gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white capitalize">{activeTab === 'overview' ? 'Performance Board' : `${activeTab} cabinet`}</h2>
            <p className="text-xs text-neutral-500 font-light mt-0.5">Secure client portal interface in full contract mode.</p>
          </div>
          <div className="flex items-center gap-2 text-xxs font-mono text-[#FF5F29] bg-[#FF5F29]/5 border border-[#FF5F29]/10 px-3 py-1.5 rounded-sm">
            <Shield className="w-3.5 h-3.5 text-[#FF5F29]" />
            <span>DATA ENCRYPTED: CLIENT ID-{clientProfile?.clientId.substring(0, 8)}</span>
          </div>
        </div>

        {/* TAB 1: HUB OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-8 font-sans">
            
            {/* CORE KPI SUMMARY */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#111111] border border-white/5 p-5 rounded-sm">
                <span className="font-mono text-xxs tracking-wider text-[#6B6B6B] uppercase font-bold">Total Capital Ad Spend</span>
                <p className="font-serif text-2xl font-bold text-[#fafaf8] mt-2">${totalSpend.toLocaleString()}</p>
                <p className="text-[10px] text-neutral-500 mt-1">Across all synced acquisition loops</p>
              </div>

              <div className="bg-[#111111] border border-white/5 p-5 rounded-sm">
                <span className="font-mono text-xxs tracking-wider text-[#6B6B6B] uppercase font-bold">Generated Inquiries</span>
                <p className="font-serif text-2xl font-bold text-[#FF5F29] mt-2">{totalLeads}</p>
                <p className="text-[10px] text-neutral-500 mt-1">CPA (Per lead cost): ${cpaValue}</p>
              </div>

              <div className="bg-[#111111] border border-white/5 p-5 rounded-sm">
                <span className="font-mono text-xxs tracking-wider text-[#6B6B6B] uppercase font-bold">Validated Qualified Opportunities</span>
                <p className="font-serif text-2xl font-bold text-[#fafaf8] mt-2">{totalQualified}</p>
                <p className="text-[10px] text-neutral-500 mt-1">Qualification efficiency: {totalLeads > 0 ? ((totalQualified / totalLeads) * 100).toFixed(0) : '0'}%</p>
              </div>

              <div className="bg-[#111111] border border-white/5 p-5 rounded-sm">
                <span className="font-mono text-xxs tracking-wider text-[#6B6B6B] uppercase font-bold">Attributed Live Revenue</span>
                <p className="font-serif text-2xl font-bold text-emerald-400 mt-2">${totalRevenue.toLocaleString()}</p>
                <p className="text-[10px] text-neutral-500 mt-1">ROAS: {roiMultiplier}x investment return</p>
              </div>
            </div>

            {/* DYNAMIC TELEMETRY AREA GRAPH */}
            <div className="bg-[#111111] border border-white/5 rounded-sm p-6">
              <h4 className="font-serif text-md font-bold text-white mb-4">Contract Performance Analytics</h4>
              <div className="h-72 w-full">
                {formattedChartData.length === 0 ? (
                  <div className="w-full h-full flex items-center justify-center italic text-xs text-neutral-500">
                    Establishing live tracking feeds... Wait for active campaign snapshots.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={formattedChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF5F29" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#FF5F29" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222"/>
                      <XAxis dataKey="date" stroke="#666" fontSize={10} fontClass="font-mono"/>
                      <YAxis stroke="#666" fontSize={10} fontClass="font-mono"/>
                      <Tooltip contentStyle={{ backgroundColor: '#141414', borderColor: '#333', fontSize: '11px' }}/>
                      <Area type="monotone" dataKey="leads" name="Leads" stroke="#FF5F29" strokeWidth={1.5} fillOpacity={1} fill="url(#leadsGrad)" />
                      <Area type="monotone" dataKey="qualified" name="Qualified Leads" stroke="#FFB800" strokeWidth={1.5} fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* TWO COLUMN SUMMARY: DELIVERABLES & BILLS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              
              {/* CURRENT ACTIVE MILESTONES */}
              <div className="bg-[#111111] border border-white/5 p-6 rounded-sm">
                <h4 className="font-serif text-md font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF5F29]" /> Active Technical Milestones
                </h4>
                <div className="flex flex-col gap-3 text-xs">
                  {deliverables.length === 0 ? (
                    <p className="italic text-neutral-500 text-center py-4">No milestone schedule logged.</p>
                  ) : (
                    deliverables.map(item => (
                      <div key={item.id} className="bg-neutral-900/60 p-3.5 border border-white/5 rounded-sm flex justify-between items-center">
                        <div>
                          <p className="font-bold text-neutral-200">{item.title}</p>
                          <p className="text-[10px] text-neutral-500 font-mono mt-1">Due target: {new Date(item.dueDate).toLocaleDateString()}</p>
                        </div>
                        <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                          item.status === 'ready' || item.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' : 'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                        }`}>
                          {item.status.replace('_', ' ')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* OUTSTANDING PAYMENTS STATE */}
              <div className="bg-[#111111] border border-white/5 p-6 rounded-sm">
                <h4 className="font-serif text-md font-bold text-white mb-4 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-[#FF5F29]" /> Billing Statements Summary
                </h4>
                <div className="flex flex-col gap-3 text-xs font-sans">
                  {invoices.length === 0 ? (
                    <p className="italic text-neutral-500 text-center py-4">Account in stellar standing. No pending balances mapped.</p>
                  ) : (
                    invoices.map(inv => (
                      <div key={inv.id} className="bg-neutral-900/60 p-3.5 border border-white/5 rounded-sm flex justify-between items-center">
                        <div>
                          <p className="font-bold text-neutral-200">Ref No: {inv.invoiceNumber}</p>
                          <p className="text-[10px] text-neutral-500 font-mono mt-1">Due balance date: {new Date(inv.dueDate).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-sm font-bold text-white">${inv.amount.toLocaleString()}</p>
                          <span className={`inline-block text-[8px] tracking-wider font-mono uppercase px-1.5 rounded mt-0.5 ${
                            inv.status === 'paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: REVIEW REPORTS */}
        {activeTab === 'reports' && (
          <div className="flex flex-col gap-6 font-sans">
            <h4 className="font-serif text-md font-bold text-white pb-2 border-b border-neutral-800">Operational Inbound Audits & Performance Reports</h4>
            {reports.length === 0 ? (
              <p className="font-light text-neutral-400 text-xs italic">Reports are published monthly by our analyst team. We are currently configuring your initial audit report pipeline files.</p>
            ) : (
              <div className="flex flex-col gap-6">
                {reports.map(rep => (
                  <div key={rep.id} className="bg-[#111111] border border-white/5 rounded-sm p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-start pb-3 border-b border-neutral-800">
                      <div>
                        <h3 className="text-md font-bold text-white">{rep.title}</h3>
                        <p className="text-xxs font-mono text-[#FF5F29] uppercase mt-0.5">Campaign Month: {rep.month}</p>
                      </div>
                      <span className="text-xxs font-mono text-neutral-400">Published: {new Date(rep.created_at).toLocaleDateString()}</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">Ad Spend</span>
                        <p className="font-mono text-sm font-bold text-white mt-1">${rep.spend.toLocaleString()}</p>
                      </div>
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">Leads</span>
                        <p className="font-mono text-sm font-bold text-white mt-1">{rep.leads}</p>
                      </div>
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">CPL</span>
                        <p className="font-mono text-sm font-bold text-[#FF5F29] mt-1">${rep.cpl}</p>
                      </div>
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">Qual Efficiency</span>
                        <p className="font-mono text-sm font-bold text-white mt-1">{(rep.conversionRate * 100).toFixed(0)}%</p>
                      </div>
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">Attributed Rev</span>
                        <p className="font-mono text-sm font-bold text-emerald-400 mt-1">${rep.revenue.toLocaleString()}</p>
                      </div>
                      <div className="bg-neutral-900/60 p-3.5 rounded border border-white/5">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase select-none">ROAS</span>
                        <p className="font-mono text-sm font-bold text-white mt-1">{rep.roas}x</p>
                      </div>
                    </div>

                    <div className="bg-[#161616] border border-white/5 p-4 rounded-sm">
                      <p className="font-serif text-xs font-bold text-white mb-1">Executive Summary Analytics</p>
                      <p className="text-xs text-neutral-300 leading-relaxed font-light">{rep.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CONTRACT PROJECTS & DELIVERY PLAN */}
        {activeTab === 'projects' && (
          <div className="flex flex-col gap-6 font-sans">
            <h4 className="font-serif text-md font-bold text-white pb-2 border-b border-neutral-800">Active Structural Engagements</h4>
            
            {projects.length === 0 ? (
              <p className="italic text-neutral-500 text-xs">No project boards linked.</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects.map(p => {
                  const correlatedDevs = deliverables.filter(d => d.projectId === p.id);
                  return (
                    <div key={p.id} className="bg-[#111111] border border-white/5 rounded-sm p-6 flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-md font-bold text-white">{p.name}</h3>
                          <p className="text-xxs font-mono text-[#FF5F29] mt-0.5">BOARD ID: {p.id.substring(0,8)}</p>
                        </div>
                        <span className="text-xxs bg-neutral-900 px-2.5 py-1 rounded border border-white/5 text-neutral-300 font-mono capitalize">{p.status}</span>
                      </div>

                      <p className="text-xs text-neutral-400 leading-relaxed font-light">{p.description || 'Campaign optimization schedule active.'}</p>

                      <div className="border-t border-neutral-900 pt-3">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#6B6B6B] font-bold mb-3">Tasks and Deliverables</p>
                        <div className="flex flex-col gap-2">
                          {correlatedDevs.length === 0 ? (
                            <p className="text-xxs text-neutral-500 italic">No tasks mapped on this sprint board segment.</p>
                          ) : (
                            correlatedDevs.map(dev => (
                              <div key={dev.id} className="bg-neutral-950 p-3 rounded flex justify-between items-center text-xs">
                                <span className="font-bold text-neutral-200">{dev.title}</span>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[9px] text-[#6B6B6B]">Target: {new Date(dev.dueDate).toLocaleDateString()}</span>
                                  <span className={`text-[8px] font-mono uppercase px-1.5 rounded ${
                                    dev.status === 'ready' || dev.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                                  }`}>{dev.status}</span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CAMPAIGN TELEMETRY DUMP */}
        {activeTab === 'metrics' && (
          <div className="flex flex-col gap-6 font-sans">
            <h4 className="font-serif text-md font-bold text-white pb-2 border-b border-neutral-800">Historical Daily Telemetry Metrics Logs</h4>
            
            <div className="overflow-x-auto bg-[#111111] border border-white/5 rounded-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-900 font-mono text-[9px] text-neutral-400 uppercase tracking-widest border-b border-neutral-800">
                    <th className="p-4">Date stamp</th>
                    <th className="p-4">Channel source</th>
                    <th className="p-4">Budget spend</th>
                    <th className="p-4">Unqualified Leads</th>
                    <th className="p-4">Qualified Leads</th>
                    <th className="p-4">Attributed Rev</th>
                    <th className="p-4">ROAS</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-neutral-300">
                  {campaignMetrics.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center italic text-neutral-500">No telemetry log snapshots stored in contract db yet.</td>
                    </tr>
                  ) : (
                    campaignMetrics.map(item => (
                      <tr key={item.id} className="border-b border-neutral-900 hover:bg-neutral-950/40 transition-colors">
                        <td className="p-4 text-white font-sans">{new Date(item.date).toLocaleDateString()}</td>
                        <td className="p-4 uppercase font-sans font-bold">{item.channel}</td>
                        <td className="p-4 text-white">${item.spend}</td>
                        <td className="p-4 text-amber-400">{item.leads}</td>
                        <td className="p-4 text-yellow-300">{item.qualifiedLeads}</td>
                        <td className="p-4 text-emerald-400">${item.revenue.toLocaleString()}</td>
                        <td className="p-4 text-white">{(item.spend > 0 ? (item.revenue / item.spend).toFixed(1) : '0')}x</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: BILLING OVERVIEW */}
        {activeTab === 'billing' && (
          <div className="flex flex-col gap-6 font-sans">
            <h4 className="font-serif text-md font-bold text-white pb-2 border-b border-neutral-800">Sovereign Billing Mappings</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <div className="bg-[#111111] p-5 border border-white/5 rounded-sm">
                <span className="font-mono text-xxs uppercase tracking-wider text-[#6B6B6B]">MAPPED RETAINER</span>
                <p className="font-serif text-xl font-bold mt-2 text-white">{clientInfo?.budget || 'Custom contract'}</p>
                <p className="text-[10px] text-neutral-500 mt-1">Based on validated system performance</p>
              </div>
              <div className="bg-[#111111] p-5 border border-[#FF5F29]/20 rounded-sm">
                <span className="font-mono text-xxs uppercase tracking-wider text-[#FF5F29]">PENDING OUTSTANDING</span>
                <p className="font-serif text-xl font-bold mt-2 text-white">
                  ${invoices.filter(i => i.status !== 'paid').reduce((sum, item) => sum + item.amount, 0).toLocaleString()}
                </p>
                <p className="text-[10px] text-neutral-500 mt-1">Clearing on upcoming contract schedules</p>
              </div>
              <div className="bg-[#111111] p-5 border border-white/5 rounded-sm">
                <span className="font-mono text-xxs uppercase tracking-wider text-[#6B6B6B]">PAST SYSTEM BALANCES CLEAR</span>
                <p className="font-serif text-xl font-bold mt-2 text-emerald-400">
                  ${invoices.filter(i => i.status === 'paid').reduce((sum, item) => sum + item.amount, 0).toLocaleString()}
                </p>
                <p className="text-[10px] text-neutral-500 mt-1">Operational trust established</p>
              </div>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-sm p-6">
              <h3 className="font-serif text-md font-bold text-white mb-4">Full Retainer Statements</h3>
              <div className="flex flex-col gap-3">
                {invoices.length === 0 ? (
                  <p className="italic text-neutral-500 text-xs text-center py-4">Retainer statements records are currently updating in banking queue.</p>
                ) : (
                  invoices.map(invoice => (
                    <div key={invoice.id} className="bg-neutral-900 border border-white/5 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-neutral-200">Invoice: #{invoice.invoiceNumber}</span>
                          <span className={`text-[8px] font-mono uppercase tracking-wider px-1 rounded ${
                            invoice.status === 'paid' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-500'
                          }`}>{invoice.status}</span>
                        </div>
                        <p className="text-xxs text-neutral-500 font-mono">Due on schedule: {new Date(invoice.dueDate).toLocaleDateString()}</p>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-auto">
                        <span className="font-mono text-sm font-bold text-white">${invoice.amount.toLocaleString()}</span>
                        <button className="text-neutral-400 hover:text-white transition-all cursor-pointer font-bold text-xxs uppercase border border-white/10 px-3 py-1.5 rounded-sm bg-neutral-950">Bank Wire details</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SECURITY PASS OVERRIDE */}
        {activeTab === 'security' && (
          <div className="flex flex-col gap-6 font-sans max-w-lg">
            <h4 className="font-serif text-md font-bold text-white pb-2 border-b border-neutral-800">Secure Credentials Maintenance</h4>
            
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Secure key management. As a premium client system co-owner, you can reset your encrypted dashboard credentials at any time.
            </p>

            {clientProfile?.role === 'client_viewer' ? (
              <div className="bg-neutral-900 border border-white/5 p-4 rounded text-xs text-amber-300 flex gap-2.5 items-center">
                <AlertCircle className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Read-Only Viewer Authorization context. Portal key resets are restricted to Owner profiles.</span>
              </div>
            ) : (
              <form onSubmit={handlePasswordResetSubmit} className="flex flex-col gap-4 mt-2">
                {passSuccess && <div className="p-3.5 bg-emerald-950/20 border border-emerald-500/25 text-emerald-300 rounded text-xs">{passSuccess}</div>}
                {passError && <div className="p-3.5 bg-red-950/20 border border-red-500/25 text-red-300 rounded text-xs">{passError}</div>}

                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">New Portal Password Key (6+ chars)</label>
                  <input
                    type="password"
                    placeholder="Input highly complex key phrase..."
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-2.5 text-xs focus:border-[#FF5F29] outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-3 self-start bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-[10px] font-bold uppercase rounded-sm cursor-pointer transition-all"
                >
                  SAVE SECRET KEY
                </button>
              </form>
            )}
          </div>
        )}

      </main>

    </div>
  );
}
