import { useState, useEffect, FormEvent } from 'react';
import {
  FileSpreadsheet,
  Plus,
  Trash2,
  Sliders,
  DollarSign,
  Activity,
  Check,
  User,
  Calendar,
  X,
  UserCheck,
  Briefcase,
  Layers,
  FileText,
  ToggleLeft,
  CheckSquare,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface PortalClient {
  id: string;
  name: string;
  industry: string;
  budget: string;
  created_at: string;
}

interface PortalClientUser {
  id: string;
  clientId: string;
  username: string;
  role: 'client_admin' | 'client_viewer';
  created_at: string;
}

interface PortalProject {
  id: string;
  clientId: string;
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
  clientId: string;
  title: string;
  month: string;
  leads: number;
  qualified: number;
  bookedCalls: number;
  conversionRate: number; // as ratio e.g. 0.45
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
  clientId: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
}

interface CollaborativeClientsProps {
  adminToken: string;
  adminUser: string;
}

export default function CollaborativeClients({ adminToken, adminUser }: CollaborativeClientsProps) {
  const [subTab, setSubTab] = useState<'directory' | 'users' | 'projects' | 'reports' | 'invoices'>('directory');

  // Payload catalogs state
  const [clients, setClients] = useState<PortalClient[]>([]);
  const [clientUsers, setClientUsers] = useState<PortalClientUser[]>([]);
  const [projects, setProjects] = useState<PortalProject[]>([]);
  const [deliverables, setDeliverables] = useState<PortalDeliverable[]>([]);
  const [reports, setReports] = useState<PortalReport[]>([]);
  const [invoices, setInvoices] = useState<PortalInvoice[]>([]);

  // Sync loader block
  useEffect(() => {
    fetchCollections();
  }, [subTab]);

  const fetchCollections = async () => {
    try {
      const auth = { Authorization: `Bearer ${adminToken}` };
      
      const rClient = await fetch('/api/admin/clients', { headers: auth });
      if (rClient.ok) setClients(await rClient.json());

      if (subTab === 'users') {
        const rUsers = await fetch('/api/admin/client-users', { headers: auth });
        if (rUsers.ok) setClientUsers(await rUsers.json());
      }
      if (subTab === 'projects') {
        const rProjs = await fetch('/api/admin/projects', { headers: auth });
        if (rProjs.ok) setProjects(await rProjs.json());
        const rDevs = await fetch('/api/admin/deliverables', { headers: auth });
        if (rDevs.ok) setDeliverables(await rDevs.json());
      }
      if (subTab === 'reports') {
        const rRep = await fetch('/api/admin/reports', { headers: auth });
        if (rRep.ok) setReports(await rRep.json());
      }
      if (subTab === 'invoices') {
        const rInv = await fetch('/api/admin/invoices', { headers: auth });
        if (rInv.ok) setInvoices(await rInv.json());
      }
    } catch (err) {
      console.error('Failed syncing collaborative client schema:', err);
    }
  };

  // ===================================
  // DIRECTORY OPERATIONS
  // ===================================
  const [clientFormName, setClientFormName] = useState('');
  const [clientFormIndustry, setClientFormIndustry] = useState('Restaurants & Fast Food');
  const [clientFormBudget, setClientFormBudget] = useState('Rs. 150,000 /mo');

  const handleCreateClient = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientFormName) return;

    try {
      const response = await fetch('/api/admin/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          name: clientFormName,
          industry: clientFormIndustry,
          budget: clientFormBudget
        })
      });
      if (response.ok) {
        setClientFormName('');
        fetchCollections();
        alert('Active Corporate Client structure mapped.');
      }
    } catch (err) {
      console.error('Failed Client Creation:', err);
    }
  };

  // ===================================
  // PORTAL USER INVITES
  // ===================================
  const [targetIdClient, setTargetIdClient] = useState('');
  const [inviteUser, setInviteUser] = useState('');
  const [invitePass, setInvitePass] = useState('');
  const [inviteRole, setInviteRole] = useState<'client_admin' | 'client_viewer'>('client_viewer');

  const handleInviteClientUser = async (e: FormEvent) => {
    e.preventDefault();
    if (!targetIdClient || !inviteUser || !invitePass) return;

    try {
      const response = await fetch('/api/admin/client-users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          clientId: targetIdClient,
          username: inviteUser,
          password: invitePass,
          role: inviteRole
        })
      });
      if (response.ok) {
        setInviteUser('');
        setInvitePass('');
        fetchCollections();
        alert(`Portal Credentials securely mapped for client user username: ${inviteUser}`);
      } else {
        const r = await response.json();
        alert(r.error || 'Server rejected invite credentials creation.');
      }
    } catch (err) {
      console.error('User provision exception:', err);
    }
  };

  // ===================================
  // ENGAGEMENTS (Sprints / Tasks)
  // ===================================
  const [activeProjClient, setActiveProjClient] = useState('');
  const [newProjName, setNewProjName] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  const [activeDelivProj, setActiveDelivProj] = useState('');
  const [newDelivName, setNewDelivName] = useState('');
  const [newDelivDueDate, setNewDelivDueDate] = useState('');

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeProjClient || !newProjName) return;

    try {
      const r = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          clientId: activeProjClient,
          name: newProjName,
          description: newProjDesc,
          status: 'active'
        })
      });
      if (r.ok) {
        setNewProjName('');
        setNewProjDesc('');
        fetchCollections();
        alert('Sprint Project mapped for active telemetry oversight.');
      }
    } catch (err) {
      console.error('Project creation fail:', err);
    }
  };

  const handleCreateDeliverable = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeDelivProj || !newDelivName || !newDelivDueDate) return;

    try {
      const r = await fetch('/api/admin/deliverables', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          projectId: activeDelivProj,
          title: newDelivName,
          dueDate: newDelivDueDate,
          status: 'ready'
        })
      });
      if (r.ok) {
        setNewDelivName('');
        setNewDelivDueDate('');
        fetchCollections();
        alert('Action Deliverable deadline set.');
      }
    } catch (err) {
      console.error('Deliverable creation exception:', err);
    }
  };

  const handleToggleDeliverableStatus = async (id: string, currentStatus: string) => {
    const targetStatus = currentStatus === 'approved' ? 'pending' : 'approved';
    try {
      await fetch(`/api/admin/deliverables/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status: targetStatus })
      });
      fetchCollections();
    } catch (err) {
      console.error('Error changing deliverable status:', err);
    }
  };

  // ===================================
  // MONTHLY STATS PUBLISHING
  // ===================================
  const [targetRepClient, setTargetRepClient] = useState('');
  const [repTitle, setRepTitle] = useState('');
  const [repMonth, setRepMonth] = useState('May 2026');
  const [repSpend, setRepSpend] = useState('750');
  const [repLeads, setRepLeads] = useState('45');
  const [repQual, setRepQual] = useState('22');
  const [repCalls, setRepCalls] = useState('14');
  const [repSummary, setRepSummary] = useState('');

  const handlePublishMonthlyReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!targetRepClient || !repTitle || !repMonth) return;

    // Automated indicators math
    const valSpend = Number(repSpend);
    const valLeads = Number(repLeads);
    const valQual = Number(repQual);
    const cpl = valLeads > 0 ? Number((valSpend / valLeads).toFixed(1)) : 0;
    const efficiency = valLeads > 0 ? Number((valQual / valLeads).toFixed(2)) : 0;

    try {
      const response = await fetch('/api/admin/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          clientId: targetRepClient,
          title: repTitle,
          month: repMonth,
          spend: valSpend,
          leads: valLeads,
          qualified: valQual,
          bookedCalls: Number(repCalls),
          conversionRate: efficiency,
          cpl,
          roas: 4.2, // Simulated baseline
          revenue: valSpend * 4.2, // Simulated baseline
          summary: repSummary,
          isPublished: true
        })
      });
      if (response.ok) {
        setRepTitle('');
        setRepSummary('');
        fetchCollections();
        alert('Monthly Performance Review published securely to direct partner accounts.');
      }
    } catch (err) {
      console.error('Failed to submit analytical report:', err);
    }
  };

  // ===================================
  // FINANCIAL LEDGER
  // ===================================
  const [invClient, setInvClient] = useState('');
  const [invNum, setInvNum] = useState('');
  const [invAmount, setInvAmount] = useState('1500');
  const [invStatus, setInvStatus] = useState<'paid' | 'unpaid'>('unpaid');

  const handlePublishInvoice = async (e: FormEvent) => {
    e.preventDefault();
    if (!invClient || !invNum || !invAmount) return;

    try {
      const r = await fetch('/api/admin/invoices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          clientId: invClient,
          invoiceNumber: invNum,
          amount: Number(invAmount),
          status: invStatus
        })
      });
      if (r.ok) {
        setInvNum('');
        fetchCollections();
        alert('Billing Invoice record registered on contract account.');
      }
    } catch (err) {
      console.error('Invoice logging crashed:', err);
    }
  };

  const handleToggleInvoicePaid = async (id: string, current: string) => {
    const next = current === 'paid' ? 'unpaid' : 'paid';
    try {
      await fetch(`/api/admin/invoices/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status: next })
      });
      fetchCollections();
    } catch (err) {
      console.error('Failed billing toggling:', err);
    }
  };

  return (
    <div className="font-sans flex flex-col gap-6">
      
      {/* SECONDARY HORIZONTAL TAB STRIP */}
      <div className="flex border-b border-white/5 py-1 whitespace-nowrap overflow-x-auto gap-2 font-mono text-xxs">
        <button
          onClick={() => setSubTab('directory')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'directory' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Corporate Directory
        </button>

        <button
          onClick={() => setSubTab('users')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'users' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Portal logins Setup
        </button>

        <button
          onClick={() => setSubTab('projects')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'projects' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Engagements & Deliveries
        </button>

        <button
          onClick={() => setSubTab('reports')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'reports' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Publish Performance reports
        </button>

        <button
          onClick={() => setSubTab('invoices')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'invoices' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Billing & Inflow Tracker
        </button>
      </div>

      {/* RENDER VIEW: DIRECTORY SHEET */}
      {subTab === 'directory' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-[#141414] border border-white/5 rounded-sm p-5 flex flex-col gap-4 text-xs">
            <h3 className="font-serif text-xs font-bold text-white pb-1.5 border-b border-neutral-800">Map Corporate Accounts</h3>
            <form onSubmit={handleCreateClient} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Company Corporate Label</label>
                <input
                  type="text"
                  placeholder="e.g., Karachi Food Syndicate"
                  value={clientFormName}
                  onChange={(e) => setClientFormName(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Verticle Sector</label>
                <input
                  type="text"
                  value={clientFormIndustry}
                  onChange={(e) => setClientFormIndustry(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Contract Budget Size /mo</label>
                <input
                  type="text"
                  value={clientFormBudget}
                  onChange={(e) => setClientFormBudget(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />
              </div>
              <button type="submit" className="mt-2 py-2.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-xxs font-bold uppercase rounded cursor-pointer transition-all">
                Map Active Client
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-[#141414] border border-white/5 rounded-sm p-6">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Corporate Accounts Directory</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {clients.length === 0 ? (
                <p className="italic text-[#6B6B6B] text-xs">No active clients provisioned.</p>
              ) : (
                clients.map(p => (
                  <div key={p.id} className="bg-neutral-900 border border-white/5 p-4 rounded-sm flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-sm font-bold text-white leading-tight">{p.name}</h4>
                      <p className="text-[10px] font-mono text-neutral-400 mt-1 capitalize">{p.industry}</p>
                    </div>
                    <div className="border-t border-neutral-800 pt-2.5 mt-3 flex justify-between items-center text-xxs font-mono text-neutral-500">
                      <span>BUDGET: {p.budget}</span>
                      <span className="text-[9px]">ID-{p.id.substring(0,8)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: PORTAL LOGINS */}
      {subTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <div className="lg:col-span-5 bg-[#141414] border border-white/5 p-5 rounded">
            <h3 className="font-serif text-xs font-bold text-white pb-2 border-b border-neutral-800">Provision Client Credentials</h3>
            <form onSubmit={handleInviteClientUser} className="flex flex-col gap-3 mt-3">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase">Bind to Corporate Client Identity</label>
                <select
                  value={targetIdClient}
                  onChange={(e) => setTargetIdClient(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                  required
                >
                  <option value="">Select Accounts Map</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase">Portal Access UserName Password (Email style preferred)</label>
                <input
                  type="text"
                  placeholder="e.g., hashir_syndicate"
                  value={inviteUser}
                  onChange={(e) => setInviteUser(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase">Temporary Passphrase Code</label>
                <input
                  type="password"
                  placeholder="Establish hard passcode phrase"
                  value={invitePass}
                  onChange={(e) => setInvitePass(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase">Portal Access Privileges Context</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                >
                  <option value="client_viewer">Viewer (Read-only review reports list access)</option>
                  <option value="client_admin">Client Admin (View + capability to update passwords)</option>
                </select>
              </div>

              <button type="submit" className="mt-2 py-2.5 bg-[#FF5F29] text-white font-mono text-xxs font-bold uppercase rounded cursor-pointer">Invite Partner Users</button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#141414] border border-white/5 rounded p-6">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Active Portal Access Credentials</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono [font-size:10.5px]">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-500 py-2">
                    <th className="pb-2">Corporate Map</th>
                    <th className="pb-2">Access Namespace</th>
                    <th className="pb-2">Privilege Context</th>
                    <th className="pb-2">Invitation Date</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-300">
                  {clientUsers.map(cu => {
                    const comp = clients.find(c => c.id === cu.clientId);
                    return (
                      <tr key={cu.id} className="border-b border-neutral-900/40 py-2">
                        <td className="py-2.5 font-sans font-semibold text-white">{comp?.name || 'Unknown mapping'}</td>
                        <td className="py-2.5 text-[#FF5F29]">{cu.username}</td>
                        <td className="py-2.5 text-neutral-400 font-sans uppercase">{cu.role}</td>
                        <td className="py-2.5 text-neutral-500">{new Date(cu.created_at || Date.now()).toLocaleDateString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: ENGAGEMENTS & MILESTONES */}
      {subTab === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          {/* SPRINT PROJECT BUILDER */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-[#141414] border border-white/5 p-5 rounded flex flex-col gap-3">
              <h3 className="font-serif text-xs font-semibold text-white pb-1.5 border-b border-neutral-800">Map Deliveries Sprint Project</h3>
              <form onSubmit={handleCreateProject} className="flex flex-col gap-3">
                <select
                  value={activeProjClient}
                  onChange={(e) => setActiveProjClient(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                  required
                >
                  <option value="">Map Customer Name</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Task board Title (e.g., Meta Ads Loop Phase 1)"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />
                
                <textarea
                  placeholder="High-level target description details..."
                  rows={2}
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                />

                <button type="submit" className="py-2 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-xxs uppercase font-bold rounded-sm">Sync Project Board</button>
              </form>
            </div>

            {/* DELIVERABLE BUILDER */}
            <div className="bg-[#141414] border border-white/5 p-5 rounded flex flex-col gap-3">
              <h3 className="font-serif text-xs font-semibold text-white pb-1.5 border-b border-neutral-800">Append Action Deliverable Milestone</h3>
              <form onSubmit={handleCreateDeliverable} className="flex flex-col gap-3">
                <select
                  value={activeDelivProj}
                  onChange={(e) => setActiveDelivProj(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                  required
                >
                  <option value="">Select Project Board Map</option>
                  {projects.map(p => {
                    const cl = clients.find(c => c.id === p.clientId);
                    return (
                      <option key={p.id} value={p.id}>{cl?.name} - {p.name}</option>
                    );
                  })}
                </select>

                <input
                  type="text"
                  placeholder="Specific Delivery Objective Name..."
                  value={newDelivName}
                  onChange={(e) => setNewDelivName(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />

                <input
                  type="date"
                  value={newDelivDueDate}
                  onChange={(e) => setNewDelivDueDate(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />

                <button type="submit" className="py-2 bg-[#FF5F29] text-white font-mono text-xxs uppercase font-bold rounded-sm">Append Deliverable</button>
              </form>
            </div>
          </div>

          {/* ACTIVE STATUS GRID */}
          <div className="lg:col-span-8 bg-[#141414] border border-white/5 rounded p-6">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Milestones & Sprint Oversights</h3>
            <div className="flex flex-col gap-5">
              {projects.length === 0 ? (
                <p className="italic text-neutral-500 font-sans">No deliverables boards synced currently.</p>
              ) : (
                projects.map(proj => {
                  const comp = clients.find(c => c.id === proj.clientId);
                  const relatedDelivs = deliverables.filter(d => d.projectId === proj.id);

                  return (
                    <div key={proj.id} className="bg-neutral-900 border border-white/5 p-4 rounded-sm">
                      <div className="flex justify-between items-start pb-2 border-b border-neutral-800">
                        <div>
                          <h4 className="font-serif text-xs font-bold text-white">{comp?.name}: {proj.name}</h4>
                          <span className="text-[10px] text-neutral-400 font-sans block mt-0.5">{proj.description}</span>
                        </div>
                        <span className="bg-[#111] px-2 py-0.5 text-[8px] font-mono rounded uppercase tracking-wider text-[#FF5F29] border border-white/5">{proj.status}</span>
                      </div>

                      <div className="flex flex-col gap-2 mt-3.5">
                        {relatedDelivs.map(del => (
                          <div key={del.id} className="bg-neutral-950 px-3.5 py-2.5 rounded-sm flex justify-between items-center text-xxs">
                            <div>
                              <p className="font-bold text-neutral-200">{del.title}</p>
                              <p className="text-[9px] text-[#6B6B6B] font-mono mt-0.5">Due mapping: {new Date(del.dueDate).toLocaleDateString()}</p>
                            </div>
                            <button
                              onClick={() => handleToggleDeliverableStatus(del.id, del.status)}
                              className={`px-2.5 py-1 text-[8.5px] font-mono border rounded uppercase cursor-pointer ${
                                del.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15 font-bold' : 'bg-neutral-900 text-[#6B6B6B] border-neutral-800'
                              }`}
                            >
                              {del.status === 'approved' ? 'Approved (Sync)' : 'Mark Approved'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: REPORTS PUBLISHING */}
      {subTab === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          {/* PUBLISHING FORM */}
          <div className="lg:col-span-5 bg-[#141414] border border-white/5 p-5 rounded flex flex-col gap-3">
            <h3 className="font-serif text-xs font-bold text-white pb-2 border-b border-neutral-800">Publish Client Performance Review</h3>
            <form onSubmit={handlePublishMonthlyReport} className="flex flex-col gap-3 mt-2">
              <select
                value={targetRepClient}
                onChange={(e) => setTargetRepClient(e.target.value)}
                className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                required
              >
                <option value="">Select Corporate Partner</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Report briefing Title (e.g., CPA Reduction Core Audit)"
                value={repTitle}
                onChange={(e) => setRepTitle(e.target.value)}
                className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Month (e.g., May 2026)"
                  value={repMonth}
                  onChange={(e) => setRepMonth(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
                <input
                  type="number"
                  placeholder="Spend budget ($ value)"
                  value={repSpend}
                  onChange={(e) => setRepSpend(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="Total Leads"
                  value={repLeads}
                  onChange={(e) => setRepLeads(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
                <input
                  type="number"
                  placeholder="Qualified"
                  value={repQual}
                  onChange={(e) => setRepQual(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
                <input
                  type="number"
                  placeholder="Calls Booked"
                  value={repCalls}
                  onChange={(e) => setRepCalls(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <textarea
                placeholder="Strategic insights & actionable feedback summaries to display in Client Portal..."
                rows={3}
                value={repSummary}
                onChange={(e) => setRepSummary(e.target.value)}
                className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                required
              />

              <button type="submit" className="py-2.5 bg-[#FF5F29] text-white font-mono text-xxs font-bold uppercase rounded cursor-pointer leading-relaxed">Publish Performance Audit</button>
            </form>
          </div>

          {/* REPORTS OUTBOX GRID */}
          <div className="lg:col-span-7 bg-[#141414] border border-white/5 p-6 rounded">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Published Reviews Cabinet</h3>
            <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-1">
              {reports.map(rep => {
                const comp = clients.find(c => c.id === rep.clientId);
                return (
                  <div key={rep.id} className="bg-neutral-900 border border-white/5 p-4 rounded-sm text-xxs">
                    <div className="flex justify-between pb-1.5 border-b border-neutral-800 mb-2">
                      <span className="font-bold text-white">{comp?.name}: {rep.title}</span>
                      <span className="font-mono text-[#FF5F29] uppercase font-bold">{rep.month}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-neutral-400 font-mono text-[9px] mb-2">
                      <span className="bg-[#111] p-1 border border-white/5 rounded">Spend: ${rep.spend}</span>
                      <span className="bg-[#111] p-1 border border-white/5 rounded">Leads: {rep.leads}</span>
                      <span className="bg-[#111] p-1 border border-white/5 rounded">CPL: ${rep.cpl}</span>
                      <span className="bg-[#111] p-1 border border-white/5 rounded">Booked: {rep.bookedCalls}</span>
                    </div>
                    <p className="text-[#6B6B6B] leading-relaxed font-sans">{rep.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: FINANCE INFLOWS LEDGER */}
      {subTab === 'invoices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          {/* LEDGER DRAUGHT */}
          <div className="lg:col-span-4 bg-[#141414] border border-white/5 p-5 rounded flex flex-col gap-3">
            <h3 className="font-serif text-xs font-bold text-white pb-1.5 border-b border-neutral-800">Draft Retention Balance Statement</h3>
            <form onSubmit={handlePublishInvoice} className="flex flex-col gap-3 mt-2">
              <select
                value={invClient}
                onChange={(e) => setInvClient(e.target.value)}
                className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                required
              >
                <option value="">Map Customer Name</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="invoice ref code (e.g., INV-025)"
                  value={invNum}
                  onChange={(e) => setInvNum(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
                <input
                  type="number"
                  placeholder="Rs. / $ Retainer Level"
                  value={invAmount}
                  onChange={(e) => setInvAmount(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <select
                value={invStatus}
                onChange={(e) => setInvStatus(e.target.value as any)}
                className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
              >
                <option value="unpaid">Unpaid level (Pending confirmation)</option>
                <option value="paid">Paid successfully (Retainer cleared)</option>
              </select>

              <button type="submit" className="py-2.5 bg-[#FF5F29] text-white font-mono font-bold uppercase text-xxs rounded">File Inflow Invoice</button>
            </form>
          </div>

          {/* LEDGER MATRIX */}
          <div className="lg:col-span-8 bg-[#141414] border border-white/5 p-6 rounded">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4 font-bold">Inflow Invoices Matrix</h3>
            <div className="overflow-x-auto text-xxs font-mono">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-500 pb-2">
                    <th className="pb-2">Corporate partner</th>
                    <th className="pb-2">Reference Ref</th>
                    <th className="pb-2">Cost Outflow</th>
                    <th className="pb-2">Contract status</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-300">
                  {invoices.map(inv => {
                    const comp = clients.find(c => c.id === inv.clientId);
                    return (
                      <tr key={inv.id} className="border-b border-neutral-900/60 leading-relaxed font-mono">
                        <td className="py-2.5 text-white font-sans font-semibold">{comp?.name || 'Unknown client'}</td>
                        <td className="py-2.5">{inv.invoiceNumber}</td>
                        <td className="py-2.5 text-emerald-400 font-bold">${inv.amount.toLocaleString()}</td>
                        <td className="py-2.5">
                          <button
                            onClick={() => handleToggleInvoicePaid(inv.id, inv.status)}
                            className={`px-2 py-0.5 border rounded cursor-pointer uppercase ${
                              inv.status === 'paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' : 'bg-red-500/10 text-red-400 border-red-500/15'
                            }`}
                          >
                            {inv.status}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
