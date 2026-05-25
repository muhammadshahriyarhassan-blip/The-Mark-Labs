import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Image as ImageIcon,
  Search,
  Plus,
  Trash2,
  Edit2,
  Check,
  LogOut,
  Globe,
  Sliders,
  Shield,
  Upload,
  X,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  User,
  Activity,
  Award,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from '../../types';
import CrmPipeline from '../admin/CrmPipeline';
import CollaborativeClients from '../admin/CollaborativeClients';
import WorkflowOperations from '../admin/WorkflowOperations';

interface AdminProps {
  onNavigate: (page: PageType, subId?: string) => void;
}

// REST schema mappings
type ContentType = 'services' | 'industries' | 'case_studies' | 'insights' | 'testimonials';

interface DBContent {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  structured_sections: any;
  meta_title: string;
  meta_description: string;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

interface DBLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  country: string;
  industry: string;
  budget: string;
  services_needed: string[];
  goals: string;
  current_marketing: string;
  timeline: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'disqualified' | 'archived';
  source: string;
  created_at: string;
}

interface DBMedia {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  url: string;
  altText: string;
  created_at: string;
}

interface DBSeo {
  id: string;
  page_route: string;
  meta_title: string;
  meta_description: string;
  open_graph_image: string;
  additional_tags: string;
  updated_at: string;
}

export default function Admin({ onNavigate }: AdminProps) {
  // Authentication & Configuration States
  const [setupRequired, setSetupRequired] = useState<boolean | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminToken, setAdminToken] = useState<string>('');
  const [adminUser, setAdminUser] = useState<string>('');
  
  // Auth Form parameters
  const [setupUser, setSetupUser] = useState('');
  const [setupPass, setSetupPass] = useState('');
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // Cockpit View Controller
  const [activeTab, setActiveTab] = useState<'overview' | 'crm' | 'clients' | 'workflow' | 'content' | 'media' | 'seo'>('overview');

  // Unified Database content variables
  const [leads, setLeads] = useState<DBLead[]>([]);
  const [contents, setContents] = useState<DBContent[]>([]);
  const [media, setMedia] = useState<DBMedia[]>([]);
  const [seoList, setSeoList] = useState<DBSeo[]>([]);
  
  // Dynamic fetching loaders
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Content manager specific states
  const [selectedContentType, setSelectedContentType] = useState<ContentType>('services');
  const [editingContent, setEditingContent] = useState<Partial<DBContent> | null>(null);
  const [isSubmitContentLoading, setIsSubmitContentLoading] = useState(false);
  const [contentFormError, setContentFormError] = useState<string | null>(null);

  // Leads Filters & View Model
  const [leadSearch, setLeadSearch] = useState('');
  const [leadFilterStatus, setLeadFilterStatus] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<DBLead | null>(null);

  // File Upload State Parameters
  const [uploadFile, setUploadFile] = useState<{ name: string; type: string; base64: string } | null>(null);
  const [uploadAlt, setUploadAlt] = useState('');
  const [isUploadLoading, setIsUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // SEO overriding form parameters
  const [editingSeo, setEditingSeo] = useState<Partial<DBSeo> | null>(null);
  const [seoFormError, setSeoFormError] = useState<string | null>(null);

  // On page load - bootstrap verification & restore previous frames safely
  useEffect(() => {
    checkSetupState();
    restoreSession();
  }, []);

  // Sync state loader
  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardPayload();
    }
  }, [isAuthenticated, activeTab, selectedContentType]);

  const restoreSession = async () => {
    const savedToken = localStorage.getItem('themarklabs_admin_token');
    const savedUser = localStorage.getItem('themarklabs_admin_username');
    if (savedToken && savedUser) {
      try {
        const response = await fetch('/api/admin/me', {
          headers: { Authorization: `Bearer ${savedToken}` }
        });
        const result = await response.json();
        if (response.ok && result.authenticated) {
          setIsAuthenticated(true);
          setAdminToken(savedToken);
          setAdminUser(savedUser);
        } else {
          // Remove stale tokens
          localStorage.removeItem('themarklabs_admin_token');
          localStorage.removeItem('themarklabs_admin_username');
        }
      } catch (err) {
        console.error('Failed state check, retaining offline context:', err);
      }
    }
  };

  const checkSetupState = async () => {
    try {
      const response = await fetch('/api/admin/setup-required');
      const result = await response.json();
      setSetupRequired(result.required);
    } catch (err) {
      console.error('Failed backend ping:', err);
    }
  };

  const handleAdminSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setIsAuthLoading(true);

    try {
      const response = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: setupUser, password: setupPass })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Server rejected administrative initialization.');
      }

      setAuthSuccess('Administrator profile initialized successfully! Please sign in below.');
      setSetupRequired(false);
      setLoginUser(setupUser);
    } catch (err: any) {
      setAuthError(err.message || 'Error occurred during initial setup pipeline.');
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleAdminLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setIsAuthLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Incorrect Credentials.');
      }

      // Secure local saves
      localStorage.setItem('themarklabs_admin_token', result.token);
      localStorage.setItem('themarklabs_admin_username', result.user.username);
      
      setAdminToken(result.token);
      setAdminUser(result.user.username);
      setIsAuthenticated(true);
    } catch (err: any) {
      setAuthError(err.message || 'Incorrect login credentials.');
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
    } catch (err) {
      console.warn('Silent exit cleanup:', err);
    }

    localStorage.removeItem('themarklabs_admin_token');
    localStorage.removeItem('themarklabs_admin_username');
    setAdminToken('');
    setAdminUser('');
    setIsAuthenticated(false);
    onNavigate('home');
  };

  // Payload collector
  const fetchDashboardPayload = async () => {
    setIsLoadingData(true);
    try {
      const authHeader = { Authorization: `Bearer ${adminToken}` };

      if (activeTab === 'overview' || activeTab === 'leads' || activeTab === 'crm') {
        const res = await fetch('/api/admin/leads', { headers: authHeader });
        if (res.ok) setLeads(await res.json());
      }

      if (activeTab === 'overview' || activeTab === 'content') {
        const res = await fetch(`/api/admin/content?type=${selectedContentType}`, { headers: authHeader });
        if (res.ok) setContents(await res.json());
      }

      if (activeTab === 'media') {
        const res = await fetch('/api/admin/media', { headers: authHeader });
        if (res.ok) setMedia(await res.json());
      }

      if (activeTab === 'seo') {
        const res = await fetch('/api/admin/seo', { headers: authHeader });
        if (res.ok) setSeoList(await res.json());
      }
    } catch (err) {
      console.error('Failed syncing admin collections:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  // Content record submissions
  const handleContentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingContent || !editingContent.title || !editingContent.slug) {
      return setContentFormError('Title and unique slug parameters are mandatory.');
    }

    setContentFormError(null);
    setIsSubmitContentLoading(true);

    try {
      const isNew = !editingContent.id;
      const apiPath = isNew ? '/api/admin/content' : `/api/admin/content/${editingContent.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const response = await fetch(apiPath, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          ...editingContent,
          type: selectedContentType
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'API Rejected form edits content parameters.');
      }

      // Restore panel list state
      setEditingContent(null);
      fetchDashboardPayload();
    } catch (err: any) {
      setContentFormError(err.message || 'Content creation block error.');
    } finally {
      setIsSubmitContentLoading(false);
    }
  };

  const handleContentDelete = async (id: string) => {
    if (!confirm('Are you absolutely sure you want to permanently delete this content block? This action cannot be undone.')) return;
    try {
      const response = await fetch(`/api/admin/content/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (response.ok) {
        fetchDashboardPayload();
      }
    } catch (err) {
      console.error('Content delete failed:', err);
    }
  };

  // Leads update handlers
  const handleLeadStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        fetchDashboardPayload();
        if (selectedLead && selectedLead.id === id) {
          const freshData = await response.json();
          setSelectedLead(freshData);
        }
      }
    } catch (err) {
      console.error('Status updating query failed:', err);
    }
  };

  const handleLeadDelete = async (id: string) => {
    if (!confirm('Permanently remove this inbound lead transaction history?')) return;
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (response.ok) {
        setSelectedLead(null);
        fetchDashboardPayload();
      }
    } catch (err) {
      console.error('Lead delete failed:', err);
    }
  };

  // File binary streaming converter and dispatch
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const targetFile = files[0];

    // Read byte blocks and compress to base64
    const fileReader = new FileReader();
    fileReader.onload = (event: any) => {
      const payloadBase64 = event.target.result.split(',')[1];
      setUploadFile({
        name: targetFile.name,
        type: targetFile.type,
        base64: payloadBase64
      });
      setUploadAlt(targetFile.name.split('.')[0].replace(/[-_]/g, ' '));
    };
    fileReader.readAsDataURL(targetFile);
  };

  const handleFileUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!uploadFile) return;

    setUploadError(null);
    setIsUploadLoading(true);

    try {
      const response = await fetch('/api/admin/media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          originalName: uploadFile.name,
          mimeType: uploadFile.type,
          altText: uploadAlt,
          fileBase64: uploadFile.base64
        })
      });

      if (!response.ok) {
        const errorResult = await response.json();
        throw new Error(errorResult.error || 'Server disk storage write rejected.');
      }

      setUploadFile(null);
      setUploadAlt('');
      fetchDashboardPayload();
    } catch (err: any) {
      setUploadError(err.message || 'Media file loading exception.');
    } finally {
      setIsUploadLoading(false);
    }
  };

  const handleMediaDelete = async (id: string) => {
    if (!confirm('Clear file from system public disk? All pages rendering this file URL will experience image breaking tags.')) return;
    try {
      const response = await fetch(`/api/admin/media/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (response.ok) {
        fetchDashboardPayload();
      }
    } catch (err) {
      console.error('Media clear call fail:', err);
    }
  };

  // SEO overriding triggers
  const handleSeoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingSeo || !editingSeo.page_route) return;

    setSeoFormError(null);
    try {
      const response = await fetch('/api/admin/seo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify(editingSeo)
      });
      if (response.ok) {
        setEditingSeo(null);
        fetchDashboardPayload();
      } else {
        const res = await response.json();
        throw new Error(res.error || 'Update metadata pipeline execution error.');
      }
    } catch (err: any) {
      setSeoFormError(err.message || 'SEO storage crash.');
    }
  };

  // Helper variables for statistics cards
  const countNewLeads = leads.filter(l => l.status === 'new').length;
  const countCaseStudies = contents.filter(c => c.type === 'case_studies').length;
  
  // Filtering algorithms
  const filteredLeads = leads.filter(l => {
    const matchesSearch =
      l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.company.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.email.toLowerCase().includes(leadSearch.toLowerCase());
    
    if (leadFilterStatus === 'all') return matchesSearch;
    return matchesSearch && l.status === leadFilterStatus;
  });

  // ==========================================
  // VIEW RENDER FOR SETUP (FIRST-TIME USER)
  // ==========================================
  if (setupRequired === true) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d] px-6 text-white font-sans">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md card-glass-premium border-[#FF5F29]/35 p-8 rounded shadow-2xl relative"
        >
          {/* Logo element */}
          <div className="flex justify-between items-center mb-6">
            <span className="font-serif text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#FF5F29] rounded-full inline-block"></span>
              THE MARK LABS
            </span>
            <span className="font-mono text-xxs bg-[#FF5F29]/10 text-[#FF5F29] px-2 py-1 rounded">SETUP SYSTEM</span>
          </div>

          <p className="text-xs text-[#FAFAF8]/70 leading-relaxed mb-6">
            Welcome to the growth systems backend. As no administrator is registered on the system database, please initialize the root administrator profile credentials below.
          </p>

          <form onSubmit={handleAdminSetupSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Admin Username</label>
              <input
                type="text"
                placeholder="e.g., mark_director"
                value={setupUser}
                onChange={(e) => setSetupUser(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs font-sans focus:border-[#FF5F29] outline-none"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Security Password (6+ characters)</label>
              <input
                type="password"
                placeholder="••••••••"
                value={setupPass}
                onChange={(e) => setSetupPass(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs font-sans focus:border-[#FF5F29] outline-none"
                required
              />
            </div>

            {authError && <div className="text-xs text-red-400 bg-red-950/20 border border-red-500/25 p-3 rounded">{authError}</div>}
            
            <button
              type="submit"
              disabled={isAuthLoading}
              className="mt-2 h-11 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] text-white font-mono text-xs font-bold uppercase rounded cursor-pointer transition-all flex items-center justify-center"
            >
              {isAuthLoading ? 'INITIALIZING PROFILES...' : 'INITIALIZE SYSTEM'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // VIEW RENDER FOR LOGIN CARD
  // ==========================================
  if (!isAuthenticated && setupRequired === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d] px-6 text-white font-sans">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md card-glass-premium border-[#FF5F29]/25 p-8 rounded shadow-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <span className="font-serif text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#FF5F29] rounded-full inline-block"></span>
              THE MARK LABS
            </span>
            <span className="font-mono text-xxs bg-neutral-800 text-[#FAFAF8]/60 px-2 py-1 rounded">RESTRICTED</span>
          </div>

          <h2 className="font-serif text-lg font-bold text-white mb-1">Administrative Center Login</h2>
          <p className="text-xs text-[#FAFAF8]/50 mb-6 font-light">Please sign-in to authorize access to database CRUD pipelines.</p>

          <form onSubmit={handleAdminLoginSubmit} className="flex flex-col gap-4">
            {authSuccess && <div className="text-xs text-emerald-400 bg-emerald-950/20 border border-emerald-500/25 p-3 rounded">{authSuccess}</div>}
            {authError && <div className="text-xs text-red-400 bg-red-950/20 border border-red-500/25 p-3 rounded">{authError}</div>}

            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold font-semibold">User Username</label>
              <input
                type="text"
                placeholder="administrator username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs font-sans focus:border-[#FF5F29] outline-none"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold font-semibold">Password Keyphrase</label>
              <input
                type="password"
                placeholder="••••••••"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs font-sans focus:border-[#FF5F29] outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isAuthLoading}
              className="mt-2 h-11 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] text-white font-mono text-xs font-bold uppercase rounded cursor-pointer transition-all flex items-center justify-center"
            >
              {isAuthLoading ? 'VERIFYING SECURITY KEYPASS...' : 'SIGN IN SECURELY'}
            </button>
          </form>

          <div className="mt-6 border-t border-[#fafaf8]/5 pt-4 text-center">
            <button onClick={() => onNavigate('home')} className="text-xxs font-mono uppercase text-[#FF5F29] hover:underline">
              &larr; Return to public site
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Wait for setup required state checks
  if (setupRequired === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d] text-white font-mono text-xs">
        CONNECTING TO SYSTEMS DB...
      </div>
    );
  }

  // ==========================================
  // VIEW RENDER FOR AUTHENTICATED WORKSPACE
  // ==========================================
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans flex flex-col md:flex-row">
      
      {/* SIDEBAR NAVIGATION COLUMN */}
      <aside className="w-full md:w-64 bg-[#141414] border-r border-[#fafaf8]/10 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 mb-8 pb-4 border-b border-[#fafaf8]/5">
            <span className="w-3 h-3 bg-[#FF5F29] rounded-full inline-block"></span>
            <div>
              <p className="font-serif text-md font-bold text-white tracking-tight">THE MARK LABS</p>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#6B6B6B]">Administration panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-neutral-900 border border-white/5 py-2.5 px-3 rounded-sm mb-6">
            <Shield className="w-4 h-4 text-[#FF5F29]" />
            <div className="truncate">
              <p className="text-[10px] font-mono text-[#6B6B6B] uppercase leading-none">Security context</p>
              <p className="text-xs font-bold text-neutral-200 mt-1 truncate">{adminUser}</p>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'overview' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Core System Monitor</span>
            </button>

            <button
              onClick={() => setActiveTab('crm')}
              className={`flex items-center justify-between py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'crm' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>CRM Pipeline Loop</span>
              </div>
              {countNewLeads > 0 && (
                <span className="bg-red-500 font-mono text-[9px] font-bold text-white px-2 py-0.5 rounded-full animate-pulse">
                  {countNewLeads}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('clients')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'clients' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Partner Portals Manager</span>
            </button>

            <button
              onClick={() => setActiveTab('workflow')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'workflow' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Growth Operations Room</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'content' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Entity Content Editor</span>
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'media' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Image Asset Library</span>
            </button>

            <button
              onClick={() => setActiveTab('seo')}
              className={`flex items-center gap-3 py-3 px-4 rounded transition-all text-xs font-medium cursor-pointer ${
                activeTab === 'seo' ? 'bg-[#FF5F29] text-white font-bold' : 'hover:bg-white/5 text-neutral-400'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Dynamic SEO & Meta</span>
            </button>
          </nav>
        </div>

        <div className="flex flex-col gap-3 mt-8 border-t border-[#fafaf8]/5 pt-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-xxs font-mono uppercase text-[#FAFAF8]/50 hover:text-white transition-all text-left"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Go to visitor site</span>
          </button>
          
          <button
            onClick={handleAdminLogout}
            className="flex items-center gap-2 text-xxs font-mono uppercase text-[#FF5F29] hover:underline cursor-pointer text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log out admin console</span>
          </button>
        </div>
      </aside>

      {/* WORKSPACE CENTRAL WORKBENCH CONTAINER */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto" style={{ maxHeight: '100vh' }}>
        
        {/* HEADER BRANDING ACTIONS */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-[#fafaf8]/10 mb-8 gap-4">
          <div>
            <h1 className="font-serif text-2xl font-bold text-white capitalize">
              {activeTab === 'overview' ? 'Operational System Metrics' : `${activeTab} Workspace`}
            </h1>
            <p className="text-xs text-[#FAFAF8]/50 font-light mt-1">
              Active node monitoring and live database schema administration keys
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.3 h-2.3 bg-emerald-400 rounded-full inline-block"></span>
            <span className="font-mono text-xxs text-neutral-400 uppercase tracking-widest">CLOUD CONNECT INTEGRITY NORMAL</span>
          </div>
        </div>

        {/* LOADING DATABASE TICKER BAR */}
        {isLoadingData && (
          <div className="bg-amber-950/20 border border-amber-500/25 text-amber-300 text-xxs font-mono py-2 px-4 rounded mb-6 animate-pulse">
            ⚡ EXECUTING DB BULK FETCH INSTRUCTIONS...
          </div>
        )}

        {/* TAB VIEW 1: OVERVIEW METRIC BOARDS */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-8">
            
            {/* GRID SUMMARY INDICATORS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#141414] border border-[#fafaf8]/5 p-5 rounded-sm relative overflow-hidden">
                <span className="font-mono text-xxs text-[#6B6B6B] uppercase font-bold tracking-wider">Total strategy inquiries</span>
                <p className="font-serif text-3xl font-bold text-white mt-1.5">{leads.length}</p>
                <div className="absolute top-4 right-4 text-[#FF5F29] p-1.5 bg-neutral-900 rounded-sm">
                  <Users className="w-4 h-4" />
                </div>
              </div>

              <div className="bg-[#141414] border border-[#FF5F29]/30 p-5 rounded-sm relative overflow-hidden">
                <span className="font-mono text-xxs text-[#FF5F29] uppercase font-bold tracking-wider">Unresolved Fresh Contacts</span>
                <p className="font-serif text-3xl font-bold text-white mt-1.5">{countNewLeads}</p>
                <div className="absolute top-4 right-4 text-red-400 p-1.5 bg-neutral-900 rounded-sm">
                  <Activity className="w-4 h-4 animate-pulse" />
                </div>
              </div>

              <div className="bg-[#141414] border border-[#fafaf8]/5 p-5 rounded-sm relative overflow-hidden">
                <span className="font-mono text-xxs text-[#6B6B6B] uppercase font-bold tracking-wider">Services Detailed Panels</span>
                <p className="font-serif text-3xl font-bold text-white mt-1.5">{contents.filter(c => c.type === 'services').length}</p>
                <div className="absolute top-4 right-4 text-neutral-400 p-1.5 bg-neutral-900 rounded-sm">
                  <Sliders className="w-4 h-4" />
                </div>
              </div>

              <div className="bg-[#141414] border border-[#fafaf8]/5 p-5 rounded-sm relative overflow-hidden">
                <span className="font-mono text-xxs text-[#6B6B6B] uppercase font-bold tracking-wider">Live Case Studies</span>
                <p className="font-serif text-3xl font-bold text-white mt-1.5">{countCaseStudies}</p>
                <div className="absolute top-4 right-4 text-neutral-400 p-1.5 bg-neutral-900 rounded-sm">
                  <Award className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* DUAL COCKPIT SPLIT PLAN */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* PUBLIC INBOX SHORTFALL LIST */}
              <div className="lg:col-span-8 bg-[#141414] border border-[#fafaf8]/10 rounded-sm p-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
                  <h3 className="font-serif text-md font-bold text-white">Latest Qualified Form Admissions</h3>
                  <button onClick={() => setActiveTab('leads')} className="font-mono text-xxs text-[#FF5F29] uppercase font-bold hover:underline">
                    Pipeline view &rarr;
                  </button>
                </div>

                <div className="flex flex-col gap-3 font-sans">
                  {leads.length === 0 ? (
                    <p className="text-xs text-[#FAFAF8]/45 italic py-4">No consumer qualifications recorded. Connect traffic to submission form.</p>
                  ) : (
                    leads.slice(0, 5).map(lead => (
                      <div
                        key={lead.id}
                        onClick={() => { setSelectedLead(lead); setActiveTab('leads'); }}
                        className="bg-[#1a1a1a]/40 hover:bg-[#1a1a1a] border border-[#fafaf8]/5 hover:border-[#FF5F29]/20 p-4 rounded-sm flex justify-between items-center transition-all cursor-pointer"
                      >
                        <div className="flex flex-col gap-1 items-start">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#FAFAF8] font-bold">{lead.name}</span>
                            <span className="text-[10px] font-mono text-[#6B6B6B]">({lead.company})</span>
                          </div>
                          <span className="text-xxs font-mono text-neutral-400 truncate max-w-sm">{lead.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xxs font-mono text-[#6B6B6B] hidden sm:inline">{lead.country}</span>
                          <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
                            lead.status === 'new' ? 'bg-red-500/10 text-red-400 border border-red-500/15' :
                            lead.status === 'qualified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' :
                            'bg-neutral-800 text-neutral-400'
                          }`}>
                            {lead.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* QUICK DATABASE HEALTH CHECK LIST */}
              <div className="lg:col-span-4 bg-[#141414] border border-[#fafaf8]/10 rounded-sm p-6 relative">
                <h3 className="font-serif text-md font-bold text-white pb-3 border-b border-white/5 mb-4">Database Persistence Health</h3>
                
                <div className="flex flex-col gap-3 font-mono text-xxs text-[#FAFAF8]/70">
                  <div className="flex justify-between py-1 border-b border-[#fafaf8]/5">
                    <span className="text-[#6B6B6B]">DRIVER:</span>
                    <span className="text-emerald-400">MicroDB File Storage</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#fafaf8]/5">
                    <span className="text-[#6B6B6B]">INTEGRITY:</span>
                    <span className="text-emerald-400">Atomic Sync Compliant</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#fafaf8]/5">
                    <span className="text-[#6B6B6B]">ADMIN CORES:</span>
                    <span>1 Active Profile</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#fafaf8]/5">
                    <span className="text-[#6B6B6B]">MEDIA ASSETS:</span>
                    <span>{media.length || 'Calculating...'} Bytes</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#6B6B6B]">SEO CHANNELS:</span>
                    <span>Dynamic Custom Router</span>
                  </div>
                </div>

                <div className="bg-[#1a1a1a] border border-[#fafaf8]/5 p-4 rounded-sm mt-5">
                  <div className="flex items-center gap-2 mb-2 text-white text-xs font-bold font-serif">
                    <User className="w-3.5 h-3.5 text-[#FF5F29]" />
                    <span>Quick Note</span>
                  </div>
                  <p className="text-[10px] text-[#6B6B6B] leading-relaxed font-sans font-light">
                    Every lead recorded triggers automated qualifications, logs analytical indicators, and updates strategic booking steps to public visitors.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB VIEW 2: LEADS PIPELINE */}
        {activeTab === 'crm' && (
          <CrmPipeline
            leads={leads as any}
            adminToken={adminToken}
            adminUser={adminUser}
            onRefresh={fetchDashboardPayload}
            onDeleteLead={handleLeadDelete}
          />
        )}

        {activeTab === 'clients' && (
          <CollaborativeClients
            adminToken={adminToken}
            adminUser={adminUser}
          />
        )}

        {activeTab === 'workflow' && (
          <WorkflowOperations
            adminToken={adminToken}
            adminUser={adminUser}
          />
        )}

        {/* TAB VIEW 3: NEW CMS CONTENT EDITOR */}
        {activeTab === 'content' && (
          <div className="flex flex-col gap-6">
            
            {/* COMPONENT SELECTION TOGGLE CAPSULE */}
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#fafaf8]/10">
              {(['services', 'industries', 'case_studies', 'insights', 'testimonials'] as ContentType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => { setSelectedContentType(type); setEditingContent(null); }}
                  className={`py-2 px-4 rounded text-xs font-mono font-bold uppercase transition-all cursor-pointer border ${
                    selectedContentType === type
                      ? 'bg-[#FF5F29] text-white border-[#FF5F29]'
                      : 'bg-[#141414] text-neutral-400 hover:text-white border-[#fafaf8]/5 hover:border-[#fafaf8]/15'
                  }`}
                >
                  {type.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* FORM MANAGER POPUP OVERLAY */}
            {editingContent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#141414] border border-[#FF5F29]/35 rounded p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex justify-between items-center pb-3 border-b border-[#fafaf8]/5">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Edit2 className="w-4 h-4 text-[#FF5F29]" />
                    {editingContent.id ? 'Modify Database Entry' : 'Add New Content Node'}
                  </h3>
                  <button onClick={() => setEditingContent(null)} className="text-neutral-500 hover:text-white transition-all cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleContentSubmit} className="flex flex-col gap-5 font-sans">
                  {contentFormError && (
                    <div className="bg-red-950/20 border border-red-500/30 text-red-200 text-xs p-4 rounded-sm">
                      {contentFormError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">Title *</label>
                      <input
                        type="text"
                        placeholder="e.g., Multi-Channel PPC Growth Engine"
                        value={editingContent.title || ''}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, title: e.target.value }))}
                        className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">URL Path Slug (Lowercase, uniqueness mandatory) *</label>
                      <input
                        type="text"
                        placeholder="e.g., multi-channel-ppc-engine"
                        value={editingContent.slug || ''}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') }))}
                        className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">Brief Summary Excerpt</label>
                    <textarea
                      rows={2}
                      placeholder="Input highly engaging, human-friendly public descriptive taglines..."
                      value={editingContent.excerpt || ''}
                      onChange={(e) => setEditingContent(prev => ({ ...prev, excerpt: e.target.value }))}
                      className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">Body Content (HTML or plain text body block)</label>
                    <textarea
                      rows={6}
                      placeholder="Input the detailed editorial case, copy text, breakdown, or testimonials detail blocks..."
                      value={editingContent.body || ''}
                      onChange={(e) => setEditingContent(prev => ({ ...prev, body: e.target.value }))}
                      className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none font-mono text-[11px]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">Override SEO Meta Title</label>
                      <input
                        type="text"
                        placeholder="Leave blank to automate default layout mappings"
                        value={editingContent.meta_title || ''}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, meta_title: e.target.value }))}
                        className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-semibold">Override SEO Meta Description</label>
                      <input
                        type="text"
                        placeholder="Custom eye-catching metadata descriptions"
                        value={editingContent.meta_description || ''}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, meta_description: e.target.value }))}
                        className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-4 py-3 text-xs focus:border-[#FF5F29] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-neutral-900 p-4 rounded-sm border border-white/5 mt-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] uppercase text-[#6B6B6B] font-bold">Priority sorting number</label>
                      <input
                        type="number"
                        placeholder="0"
                        value={editingContent.sort_order || 0}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, sort_order: Number(e.target.value) }))}
                        className="bg-[#141414] text-white border border-[#fafaf8]/10 rounded px-3 py-2 text-xs focus:border-[#FF5F29] outline-none font-mono"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="is_published"
                        checked={editingContent.is_published !== false}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, is_published: e.target.checked }))}
                        className="w-4 h-4 accent-[#FF5F29] cursor-pointer"
                      />
                      <label htmlFor="is_published" className="text-xs font-bold text-neutral-300 cursor-pointer">
                        Is Published & public visible
                      </label>
                    </div>

                    <div className="text-[10px] text-[#6B6B6B] leading-relaxed">
                      * Unchecked items are excluded from public lists but remain editable inside this console.
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setEditingContent(null)}
                      className="px-5 py-2.5 bg-neutral-900 border border-[#fafaf8]/10 rounded-sm text-xs font-mono font-bold uppercase hover:bg-[#1a1a1a] transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitContentLoading}
                      className="px-6 py-2.5 bg-[#FF5F29] border border-[#FF5F29] hover:bg-[#CC3D0A] text-white rounded-sm text-xs font-mono font-bold uppercase transition-all cursor-pointer"
                    >
                      {isSubmitContentLoading ? 'saving records...' : 'commit database save'}
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              /* ITEMS TABLE DISPLAYING METRICS */
              <div className="bg-[#141414] border border-[#fafaf8]/10 rounded-sm p-6 overflow-hidden">
                <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                  <div>
                    <h3 className="font-serif text-md font-bold text-white capitalize">Active {selectedContentType.replace('_', ' ')} list</h3>
                    <p className="text-xxs text-neutral-500 font-light mt-0.5">Database contains {contents.length} mapped schemas of this node.</p>
                  </div>
                  <button
                    onClick={() => setEditingContent({ is_published: true, sort_order: 0 })}
                    className="py-2 px-3 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-[10px] font-bold uppercase rounded-sm cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Create Node Entry
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {contents.length === 0 ? (
                    <p className="text-xs text-neutral-400 italic text-center py-10 bg-neutral-900/35 border border-dashed border-white/5 rounded">
                      Collection is currently empty. Run seeding commands or click "Create Node Entry" to persist items.
                    </p>
                  ) : (
                    contents.map(item => (
                      <div
                        key={item.id}
                        className="bg-[#1a1a1a]/40 border border-[#fafaf8]/5 p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/10 transition-all font-sans"
                      >
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs text-white font-bold">{item.title}</span>
                            <span className="text-xxs font-mono text-[#6B6B6B] truncate max-w-sm">/{item.slug}</span>
                          </div>
                          {item.excerpt && <p className="text-[11px] text-[#FAFAF8]/50 line-clamp-1">{item.excerpt}</p>}
                        </div>

                        <div className="flex items-center gap-4 self-end sm:self-auto">
                          <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                            item.is_published ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' : 'bg-amber-500/10 text-amber-400 border-amber-500/15'
                          }`}>
                            {item.is_published ? 'published' : 'draft'}
                          </span>

                          <span className="text-xxs font-mono text-[#6B6B6B]">Sort: {item.sort_order}</span>

                          <button
                            onClick={() => setEditingContent(item)}
                            className="bg-neutral-900 hover:bg-[#FF5F29]/10 border border-[#fafaf8]/10 text-neutral-300 hover:text-[#FF5F29] p-1.5 rounded-sm cursor-pointer transition-all"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleContentDelete(item.id)}
                            className="bg-red-950/15 hover:bg-red-950/45 border border-red-500/15 text-red-400 hover:text-red-300 p-1.5 rounded-sm cursor-pointer transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB VIEW 4: IMAGE ASSET LIBRARY */}
        {activeTab === 'media' && (
          <div className="flex flex-col gap-6 font-sans">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* UPLOADER CONTAINER FOR BASE64 ENCODING */}
              <div className="lg:col-span-4 bg-[#141414] border border-[#fafaf8]/10 rounded-sm p-6">
                <h3 className="font-serif text-md font-bold text-white mb-4 pb-2 border-b border-white/5">Local Media Ingress</h3>
                
                <form onSubmit={handleFileUploadSubmit} className="flex flex-col gap-4">
                  {uploadError && (
                    <div className="bg-red-950/20 border border-red-500/25 p-3 rounded text-xs text-red-200">
                      {uploadError}
                    </div>
                  )}

                  <div className="border border-dashed border-[#fafaf8]/20 bg-[#1a1a1a]/40 rounded-sm p-6 text-center cursor-pointer hover:border-[#FF5F29]/40 transition-all select-none">
                    <input
                      type="file"
                      id="media-file-input"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="media-file-input" className="cursor-pointer">
                      <Upload className="w-8 h-8 text-neutral-500 mx-auto mb-3" />
                      <p className="text-xs font-bold text-white">Click or drag images to stage</p>
                      <p className="text-[10px] text-neutral-500 mt-1 uppercase font-mono">PNG, JPG, SVG, WebP supported</p>
                    </label>
                  </div>

                  {uploadFile && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-neutral-900 border border-white/5 p-4 rounded flex items-center justify-between gap-2"
                    >
                      <div className="truncate flex flex-col gap-0.5">
                        <p className="text-xs font-bold text-white truncate">{uploadFile.name}</p>
                        <p className="text-[10px] font-mono text-neutral-500 uppercase">Size ready for dynamic compression</p>
                      </div>
                      <button onClick={() => setUploadFile(null)} className="text-neutral-400 hover:text-white transition-all cursor-pointer">
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">Image Alt-Text *</label>
                    <input
                      type="text"
                      placeholder="e.g., Elias Thorne headshot"
                      value={uploadAlt}
                      onChange={(e) => setUploadAlt(e.target.value)}
                      className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-3.5 py-2 text-xs focus:border-[#FF5F29] outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!uploadFile || isUploadLoading}
                    className="w-full py-2.5 bg-[#FF5F29] hover:bg-[#CC3D0A] disabled:bg-[#333333] disabled:text-[#6b6b6b] text-white rounded font-mono text-xs font-bold uppercase transition-all cursor-pointer"
                  >
                    {isUploadLoading ? 'WRITING PHYSICAL BYTES...' : 'UPLOAD TO SYSTEM DISK'}
                  </button>
                </form>
              </div>

              {/* ASSETS LIBRARY CORE LIST */}
              <div className="lg:col-span-8 bg-[#141414] border border-[#fafaf8]/10 rounded-sm p-6">
                <h3 className="font-serif text-md font-bold text-white pb-3 border-b border-white/5 mb-6">Device Storage Matrix</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {media.length === 0 ? (
                    <p className="col-span-full text-xs text-neutral-400 italic text-center py-10 bg-[#1a1a1a]/40 border border-dashed border-white/5 rounded">
                      Local media directories are currently empty of custom uploads.
                    </p>
                  ) : (
                    media.map(file => (
                      <div key={file.id} className="bg-[#1a1a1a] border border-[#fafaf8]/5 rounded-sm flex flex-col justify-between overflow-hidden group">
                        
                        {/* ASSET BACKGROUND VISUAL REFERENCE */}
                        <div className="h-28 bg-[#090909] flex items-center justify-center overflow-hidden border-b border-white/5 relative">
                          <img
                            src={file.url}
                            alt={file.altText}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105 duration-300"
                          />
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 p-1.5 rounded-sm">
                            <span className="font-mono text-[9px] text-white">{(file.fileSize/1024).toFixed(1)} KB</span>
                          </div>
                        </div>

                        {/* DESCRIPTIVE METADATA CODES */}
                        <div className="p-3 flex flex-col justify-between flex-grow gap-2">
                          <div>
                            <p className="text-xs font-bold text-white truncate">{file.originalName}</p>
                            <span className="text-[10px] text-[#FF5F29] font-mono select-all select-none lowercase block leading-none mt-1 truncate">
                              {file.url}
                            </span>
                          </div>

                          <div className="flex justify-between items-center border-t border-[#fafaf8]/5 pt-2 mt-1">
                            <button
                              onClick={() => { navigator.clipboard.writeText(file.url); alert('URL successfully copied to clipboard!'); }}
                              className="font-mono text-[9px] uppercase tracking-wider text-[#FF5F29] hover:underline"
                            >
                              Copy path
                            </button>

                            <button
                              onClick={() => handleMediaDelete(file.id)}
                              className="text-red-400 hover:text-red-300 transition-all cursor-pointer"
                              title="Delete File"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB VIEW 5: DYNAMIC SEO MANAGER */}
        {activeTab === 'seo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
            
            {/* OVERRIDE CREATOR FORM */}
            <div className="lg:col-span-5 bg-[#141414] border border-[#fafaf8]/10 p-6 rounded-sm">
              <h3 className="font-serif text-md font-bold text-white pb-2 border-b border-white/5 mb-4">Meta Mappings</h3>
              
              <form onSubmit={handleSeoSubmit} className="flex flex-col gap-4">
                {seoFormError && (
                  <div className="bg-red-950/25 border border-red-500/25 p-3 rounded text-xs text-red-200 font-mono">
                    {seoFormError}
                  </div>
                )}

                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">Relative Endpoint / Route Target *</label>
                  <input
                    type="text"
                    placeholder="e.g., global, services, contact, custom-promo"
                    value={editingSeo?.page_route || ''}
                    onChange={(e) => setEditingSeo(prev => ({ ...prev, page_route: e.target.value.toLowerCase().trim() }))}
                    className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-3.5 py-2.5 text-xs focus:border-[#FF5F29] outline-none"
                    required
                  />
                  <span className="text-[9px] text-[#6B6B6B] italic leading-relaxed">
                    * Mappings of "global" handles fallback values when individual triggers miss. Mappings matching slugs of pages dynamically override fallback metadata.
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">Document Override Title *</label>
                  <input
                    type="text"
                    placeholder="e.g., Growth Marketing Systems Partner | The Mark Labs"
                    value={editingSeo?.meta_title || ''}
                    onChange={(e) => setEditingSeo(prev => ({ ...prev, meta_title: e.target.value }))}
                    className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-3.5 py-2.5 text-xs focus:border-[#FF5F29] outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">Override meta description *</label>
                  <textarea
                    rows={3}
                    placeholder="Descriptive structural summaries targeting Google SEO spiders..."
                    value={editingSeo?.meta_description || ''}
                    onChange={(e) => setEditingSeo(prev => ({ ...prev, meta_description: e.target.value }))}
                    className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-3.5 py-2.5 text-xs focus:border-[#FF5F29] outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-xs">
                  <label className="font-mono text-[9px] uppercase text-[#6B6B6B] font-bold">OpenGraph Shareable Image URL</label>
                  <input
                    type="text"
                    placeholder="e.g., /uploads/og_banner-1721092.png"
                    value={editingSeo?.open_graph_image || ''}
                    onChange={(e) => setEditingSeo(prev => ({ ...prev, open_graph_image: e.target.value }))}
                    className="bg-[#1a1a1a] text-white border border-[#fafaf8]/10 rounded px-3.5 py-2.5 text-xs focus:border-[#FF5F29] outline-none font-mono"
                  />
                </div>

                <div className="flex gap-3 justify-end mt-2">
                  <button
                    type="button"
                    onClick={() => setEditingSeo(null)}
                    className="px-4 py-2 bg-neutral-900 border border-[#fafaf8]/5 hover:bg-neutral-800 text-neutral-300 font-mono text-[10px] font-bold uppercase rounded-sm cursor-pointer transition-all"
                  >
                    Clear form
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#FF5F29] border border-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-[10px] font-bold uppercase rounded-sm cursor-pointer transition-all"
                  >
                    Save Override
                  </button>
                </div>
              </form>
            </div>

            {/* SEOS ACTIVE MAPPINGS */}
            <div className="lg:col-span-7 bg-[#141414] border border-[#fafaf8]/10 p-6 rounded-sm">
              <h3 className="font-serif text-md font-bold text-[#FAFAF8] pb-3 border-b border-white/5 mb-6">Database Injected Route Overrides</h3>

              <div className="flex flex-col gap-4 font-sans">
                {seoList.map(metaObj => (
                  <div key={metaObj.id} className="bg-neutral-900/40 border border-[#fafaf8]/5 p-4 rounded-sm flex flex-col justify-between gap-3 group relative">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-[#FF5F29] matches bg-[#FF5F29]/5 py-0.5 px-2 rounded border border-[#FF5F29]/10 inline-block uppercase select-all">
                          Route: "{metaObj.page_route}"
                        </span>
                        <h4 className="text-xs text-white font-bold font-serif leading-tight mt-2">{metaObj.meta_title}</h4>
                        <p className="text-[11px] text-[#FAFAF8]/50 mt-1 leading-relaxed">{metaObj.meta_description}</p>
                      </div>

                      <button
                        onClick={() => setEditingSeo(metaObj)}
                        className="bg-neutral-900 border border-white/5 text-neutral-400 group-hover:text-white p-1.5 rounded-sm cursor-pointer transition-all"
                        title="Edit Page Meta"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-[#6B6B6B] border-t border-[#fafaf8]/5 pt-2 font-mono">
                      <span>Mapped OG: {metaObj.open_graph_image ? 'configured' : 'defaults'}</span>
                      <span>Updated: {new Date(metaObj.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
