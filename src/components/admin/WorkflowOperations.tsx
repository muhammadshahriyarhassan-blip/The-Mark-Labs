import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  Square,
  Plus,
  Trash2,
  ListTodo,
  ExternalLink,
  ChevronDown,
  Upload,
  Download,
  Terminal,
  Send,
  Workflow,
  Globe,
  Bell,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface PortalTask {
  id: string;
  leadId?: string;
  title: string;
  dueDate: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  isComplete: boolean;
  created_at: string;
}

interface WebhookLog {
  id: string;
  url: string;
  payload: string;
  status: number;
  created_at: string;
}

interface AuditLog {
  id: string;
  username: string;
  action: string;
  ipAddress: string;
  created_at: string;
}

interface WorkflowOperationsProps {
  adminToken: string;
  adminUser: string;
}

export interface WebhookConfig {
  id: string;
  url: string;
  triggerEvent: string;
  isActive: boolean;
}

export default function WorkflowOperations({ adminToken, adminUser }: WorkflowOperationsProps) {
  const [subTab, setSubTab] = useState<'tasks' | 'announcements' | 'webhooks' | 'csv' | 'logs'>('tasks');

  // Datastore tables
  const [tasks, setTasks] = useState<PortalTask[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([]);
  const [webhookLogs, setWebhookLogs] = useState<WebhookLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Announcements forms
  const [announceTitle, setAnnounceTitle] = useState('');
  const [announceContent, setAnnounceContent] = useState('');

  // Webhook forms
  const [webhookUrl, setWebhookUrl] = useState('');
  const [webhookTrigger, setWebhookTrigger] = useState('lead.created');

  // Tasks forms
  const [newTTitle, setNewTTitle] = useState('');
  const [newTDue, setNewTDue] = useState('');
  const [newTAssign, setNewTAssign] = useState(adminUser);

  // Bulk CSV raw strings state
  const [csvPasteContent, setCsvPasteContent] = useState('');

  useEffect(() => {
    fetchWorkflowOps();
  }, [subTab]);

  const fetchWorkflowOps = async () => {
    try {
      const auth = { Authorization: `Bearer ${adminToken}` };
      
      if (subTab === 'tasks') {
        const rT = await fetch('/api/admin/tasks', { headers: auth });
        if (rT.ok) setTasks(await rT.json());
      }
      if (subTab === 'webhooks') {
        const rW = await fetch('/api/admin/webhooks', { headers: auth });
        if (rW.ok) setWebhooks(await rW.json());
        const rL = await fetch('/api/admin/webhooks/logs', { headers: auth });
        if (rL.ok) setWebhookLogs(await rL.json());
      }
      if (subTab === 'logs') {
        const rAu = await fetch('/api/admin/audit-logs', { headers: auth });
        if (rAu.ok) setAuditLogs(await rAu.json());
      }
    } catch (err) {
      console.error('Failed fetching Operations context:', err);
    }
  };

  // ===================================
  // TASKS ALLOCATION
  // ===================================
  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTTitle || !newTDue) return;

    try {
      const response = await fetch('/api/admin/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          title: newTTitle,
          dueDate: newTDue,
          assignee: newTAssign,
          priority: 'medium'
        })
      });
      if (response.ok) {
        setNewTTitle('');
        setNewTDue('');
        fetchWorkflowOps();
        alert('Action Task dispatch logged.');
      }
    } catch (err) {
      console.error('Error dispatching tasks:', err);
    }
  };

  const handleToggleTaskComplete = async (id: string, current: boolean) => {
    try {
      await fetch(`/api/admin/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ isComplete: !current })
      });
      fetchWorkflowOps();
    } catch (err) {
      console.error('Failed modifying task complete state:', err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Discard operational task?')) return;
    try {
      await fetch(`/api/admin/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      fetchWorkflowOps();
    } catch (err) {
      console.error('Delete task crash:', err);
    }
  };

  // ===================================
  // BROADCAST ANNOUNCEMENTS
  // ===================================
  const handleDispatchAnnouncement = async (e: FormEvent) => {
    e.preventDefault();
    if (!announceTitle || !announceContent) return;

    try {
      const response = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          title: announceTitle,
          content: announceContent
        })
      });
      if (response.ok) {
        setAnnounceTitle('');
        setAnnounceContent('');
        alert('System Announcement published to all customer dashboards.');
      }
    } catch (err) {
      console.error('Broadcaster crash:', err);
    }
  };

  // ===================================
  // OUTBOUND WEBHOOK DISPATCH
  // ===================================
  const handleRegisterWebhook = async (e: FormEvent) => {
    e.preventDefault();
    if (!webhookUrl) return;

    try {
      const r = await fetch('/api/admin/webhooks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          url: webhookUrl,
          triggerEvent: webhookTrigger,
          isActive: true
        })
      });
      if (r.ok) {
        setWebhookUrl('');
        fetchWorkflowOps();
        alert('Active webhook dispatch configured.');
      }
    } catch (err) {
      console.error('Error logging webhook registration:', err);
    }
  };

  const handleTestWebhookUrl = async (id: string) => {
    try {
      const r = await fetch(`/api/admin/webhooks/${id}/test`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (r.ok) {
        const testRes = await r.json();
        alert(`Integration webhook trigger test completed. Status: ${testRes.status}. Output logged.`);
        fetchWorkflowOps();
      }
    } catch (err) {
      console.error('Webhook testing error:', err);
    }
  };

  // ===================================
  // CSV MIGRATOR
  // ===================================
  const handlePasteSpreadsheetImportSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!csvPasteContent.trim()) return;

    try {
      const sampleRows = csvPasteContent.split('\n');
      let successCounter = 0;

      for (let i = 0; i < sampleRows.length; i++) {
        const columns = sampleRows[i].split(',');
        if (columns.length >= 3) {
          const name = columns[0].trim();
          const email = columns[1].trim();
          const company = columns[2].trim();
          
          if (name && email && company && !name.startsWith('name')) {
            const res = await fetch('/api/admin/leads', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${adminToken}`
              },
              body: JSON.stringify({
                name,
                email,
                company,
                dealValue: 5000,
                priority: 'medium',
                leadScore: 50,
                owner: adminUser
              })
            });
            if (res.ok) successCounter++;
          }
        }
      }

      setCsvPasteContent('');
      alert(`Bulk CRM spreadsheet parsing completed. Successfully created ${successCounter} lead profiles.`);
    } catch (err) {
      console.error('Bulk parsing parser error:', err);
    }
  };

  const handleExportCsvRecordsToFile = () => {
    window.open(`/api/admin/leads/export?token=${adminToken}`, '_blank');
  };

  return (
    <div className="font-sans flex flex-col gap-6 text-xs">
      
      {/* OPERATIONS STAGE SELECTOR */}
      <div className="flex border-b border-white/5 py-1 whitespace-nowrap overflow-x-auto gap-2 font-mono text-xxs">
        <button
          onClick={() => setSubTab('tasks')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'tasks' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Staff Tasks Dispatcher
        </button>

        <button
          onClick={() => setSubTab('announcements')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'announcements' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Announcements Broadcaster
        </button>

        <button
          onClick={() => setSubTab('webhooks')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'webhooks' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          REST Automations & Webhooks
        </button>

        <button
          onClick={() => setSubTab('csv')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'csv' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Spreadsheet Importer
        </button>

        <button
          onClick={() => setSubTab('logs')}
          className={`px-4 py-2 hover:text-white uppercase transition-all rounded cursor-pointer ${
            subTab === 'logs' ? 'text-[#FF5F29] border-b border-[#FF5F29] font-bold' : 'text-neutral-400'
          }`}
        >
          Security Audit Logs
        </button>
      </div>

      {/* VIEW: STAFF TASKS DISPATCH */}
      {subTab === 'tasks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-[#141414] border border-white/5 p-5 rounded">
            <h3 className="font-serif text-xs font-bold text-white pb-1.5 border-b border-neutral-800 mb-3.5">Schedule Inflow Action Task</h3>
            <form onSubmit={handleCreateTask} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Follow-Up Action Brief</label>
                <input
                  type="text"
                  placeholder="e.g., Audit restaurants portfolio landing page"
                  value={newTTitle}
                  onChange={(e) => setNewTTitle(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Target Date Deadline</label>
                <input
                  type="date"
                  value={newTDue}
                  onChange={(e) => setNewTDue(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Staff Assignee Name</label>
                <select
                  value={newTAssign}
                  onChange={(e) => setNewTAssign(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 text-white rounded px-2 py-2 cursor-pointer"
                >
                  <option value={adminUser}>Assign to Yourself ({adminUser})</option>
                  <option value="direct_analyst">Karachi Analyst Team</option>
                  <option value="malik_marketing">Haris Malik</option>
                  <option value="director_mark">Growth Director</option>
                </select>
              </div>

              <button type="submit" className="py-2.5 bg-[#FF5F29] hover:bg-[#CC3D0A] text-white font-mono text-xxs font-bold uppercase rounded">Dispatch Action Task</button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-[#141414] border border-white/5 p-6 rounded">
            <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Operations Dispatch Board</h3>
            <div className="flex flex-col gap-3">
              {tasks.length === 0 ? (
                <p className="italic text-[#6B6B6B] text-center py-6">No pending work scheduled in this batch.</p>
              ) : (
                tasks.map(t => (
                  <div key={t.id} className="bg-neutral-900 border border-white/5 p-4 rounded flex justify-between items-center text-xxs">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleTaskComplete(t.id, t.isComplete)}
                        className={`w-4.5 h-4.5 border rounded flex items-center justify-center cursor-pointer transition-all ${
                          t.isComplete ? 'bg-emerald-500 border-emerald-600 text-white' : 'border-neutral-700 bg-neutral-950 text-transparent'
                        }`}
                      >
                        ✓
                      </button>
                      <div>
                        <p className={`font-bold text-neutral-200 ${t.isComplete ? 'line-through text-neutral-500' : ''}`}>{t.title}</p>
                        <p className="text-[10px] text-[#6B6B6B] font-mono mt-0.5">Deadline: {new Date(t.dueDate).toLocaleDateString()} | Assigned to: {t.assignee}</p>
                      </div>
                    </div>

                    <button onClick={() => handleDeleteTask(t.id)} className="text-neutral-500 hover:text-red-400 p-1 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW: ANNOUNCEMENTS DIRECT BROADCAST */}
      {subTab === 'announcements' && (
        <div className="max-w-xl bg-[#141414] border border-white/5 p-6 rounded mx-auto">
          <h3 className="font-serif text-sm font-bold text-white pb-3 border-b border-neutral-800 mb-4">Partner-Wide Announcement Broadcast</h3>
          <p className="text-xxs text-neutral-400 mb-4 font-light leading-relaxed">
            Pushes urgent alerts, platform downtime notices, service updates, or campaign reports alerts straight to all active Client Portals instantly.
          </p>

          <form onSubmit={handleDispatchAnnouncement} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Broadcast Subject Line</label>
              <input
                type="text"
                placeholder="e.g., Scheduled Core System Optimization on Ad Networks"
                value={announceTitle}
                onChange={(e) => setAnnounceTitle(e.target.value)}
                className="bg-[#1c1c1c] border border-white/10 rounded px-3 py-2 text-white"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono text-tiny text-[#6B6B6B] uppercase font-bold">Announcement Content Body Docs</label>
              <textarea
                placeholder="Compose announcement..."
                rows={4}
                value={announceContent}
                onChange={(e) => setAnnounceContent(e.target.value)}
                className="bg-[#1c1c1c] border border-white/10 rounded px-3 py-2 text-white"
                required
              />
            </div>

            <button type="submit" className="py-3 bg-[#FF5F29] text-white font-mono text-xxs font-bold uppercase rounded-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-[#CC3D0A] transition-colors shadow">
              <Bell className="w-3.5 h-3.5" />
              <span>DISPATCH BROADCAST TO PORTAL</span>
            </button>
          </form>
        </div>
      )}

      {/* VIEW: WEBHOOK DISPATCH */}
      {subTab === 'webhooks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-[#141414] border border-white/5 p-5 rounded">
            <h3 className="font-serif text-xs font-bold text-white pb-2 border-b border-neutral-800 mb-3.5">Configure Outbound webhook</h3>
            <p className="text-[10px] text-neutral-400 mb-3 font-light leading-relaxed">
              Dispatch POST HTTP payloads real-time when new CRM leads ingress. Perfect for Zapier, Slack, or Twilio Whatsapp loops.
            </p>

            <form onSubmit={handleRegisterWebhook} className="flex flex-col gap-3 font-mono">
              <div className="flex flex-col gap-1">
                <label className="text-[#6B6B6B] text-tiny uppercase font-bold">Target HTTP Post Url Endpoint</label>
                <input
                  type="url"
                  placeholder="https://hooks.zapier.com/hooks/catch/..."
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/10 rounded px-3 py-2 text-white text-xxs"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[#6B6B6B] text-tiny uppercase font-bold">Trigger Loop Event</label>
                <select
                  value={webhookTrigger}
                  onChange={(e) => setWebhookTrigger(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/10 text-white rounded px-2 py-2 cursor-pointer text-xxs"
                >
                  <option value="lead.created">New lead Prospect captured (lead.created)</option>
                  <option value="client.updated">Corporate Client record updated (client.updated)</option>
                </select>
              </div>

              <button type="submit" className="py-2.5 bg-[#FF5F29] text-white font-mono text-xxxs font-bold uppercase rounded cursor-pointer hover:bg-[#CC3D0A]">Connect Webhook Loop</button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#141414] border border-white/5 p-6 rounded flex flex-col gap-5">
            <div>
              <h3 className="font-serif text-sm font-bold text-white pb-2 border-b border-neutral-800 mb-3 font-bold">Configured Active Pipes</h3>
              <div className="flex flex-col gap-2">
                {webhooks.map(w => (
                  <div key={w.id} className="bg-neutral-900 border border-white/5 p-3 rounded-sm flex justify-between items-center text-xxs">
                    <div className="truncate pr-4 leading-normal font-mono">
                      <p className="font-bold text-white truncate text-xxs">{w.url}</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">EVENT: {w.triggerEvent}</p>
                    </div>
                    <button
                      onClick={() => handleTestWebhookUrl(w.id)}
                      className="bg-neutral-950 border border-white/10 hover:border-[#FF5F29]/30 text-[#FF5F29] px-2.5 py-1 text-[9px] uppercase tracking-wide font-mono font-bold rounded-sm cursor-pointer hover:bg-neutral-900"
                    >
                      TEST DISPATCH
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xs font-semibold text-white pb-2 border-b border-neutral-800 mb-3 font-bold">Recent HTTP logs response</h3>
              <div className="flex flex-col gap-2 font-mono text-tiny max-h-48 overflow-y-auto pr-1">
                {webhookLogs.map(l => (
                  <div key={l.id} className="bg-neutral-950/60 p-2 border border-white/5 rounded-sm flex justify-between items-center">
                    <span className="truncate text-neutral-400 max-w-[200px]">{l.url}</span>
                    <span className={`px-1.5 rounded font-black text-[9px] ${
                      l.status >= 200 && l.status < 300 ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'
                    }`}>HTTP: {l.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CSV LEGACY IMPORT EXPORT SPREADSHEETS */}
      {subTab === 'csv' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="bg-[#141414] border border-white/5 p-6 rounded flex flex-col gap-3">
            <h3 className="font-serif text-sm font-bold text-white pb-2 border-b border-neutral-800 font-bold flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#FF5F29]" /> Bulk Legacy CRM Importer
            </h3>
            <p className="text-xxs text-neutral-400 leading-relaxed font-light mb-1">
              Directly copy and paste raw CSV lines from restaurant listings files or legacy trackers. Format required: <br />
              <code className="text-[#FF5F29] font-mono block bg-black/60 p-1.5 rounded mt-1.5 select-all">name,email,company</code>
            </p>

            <form onSubmit={handlePasteSpreadsheetImportSubmit} className="flex flex-col gap-3 font-mono">
              <textarea
                placeholder="Paste spreadsheets lines (e.g., Haris Khan,haris@foodsyndicate.pk,Khan Cafe Karachi)"
                rows={6}
                value={csvPasteContent}
                onChange={(e) => setCsvPasteContent(e.target.value)}
                className="bg-[#1c1c1c] border border-white/10 rounded px-3 py-2 text-xxs text-white"
                required
              />

              <button type="submit" className="py-2.5 bg-[#FF5F29] text-white font-mono text-xxs font-bold uppercase rounded cursor-pointer">Parse CSV Imports</button>
            </form>
          </div>

          <div className="bg-[#141414] border border-white/5 p-6 rounded flex flex-col gap-4">
            <h3 className="font-serif text-sm font-bold text-white pb-2 border-b border-neutral-800 font-bold flex items-center gap-2">
              <Download className="w-4 h-4 text-emerald-400" /> Export CRM Leads data
            </h3>
            <p className="text-xxs text-neutral-400 leading-relaxed font-light">
              Secure backups. Compile of all current CRM leads, source details, budgets, message logs, and ratings scores into standard downloadable .csv spreadsheets.
            </p>

            <button
              onClick={handleExportCsvRecordsToFile}
              className="py-3 bg-neutral-900 hover:bg-neutral-950 border border-emerald-500/20 text-[#FAFAF8] hover:text-[#FF5F29] font-mono text-xs font-bold uppercase rounded cursor-pointer transition-all flex items-center justify-center gap-2 mt-2 leading-relaxed"
            >
              <Download className="w-4 h-4 text-[#FF5F29]" />
              <span>COMPILE & DOWNLOAD CSV REPORT</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW: TERMINAL AUDIT FEED */}
      {subTab === 'logs' && (
        <div className="bg-neutral-950 border border-white/10 rounded shadow-2xl p-6 font-mono text-xxs text-neutral-300">
          <div className="flex justify-between items-center text-xxs border-b border-neutral-800 pb-3 mb-4 select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF5F29] rounded-full animate-pulse"></span>
              <span className="font-bold text-white uppercase text-tiny">The Mark Labs Core Security Monitor</span>
            </div>
            <span className="text-neutral-500">SECURE SHELL OPERATOR TERMINAL</span>
          </div>

          <div className="h-[400px] overflow-y-auto flex flex-col gap-1.5 p-3 bg-black/60 rounded border border-neutral-900 scrollbar-thin select-all">
            {auditLogs.length === 0 ? (
              <p className="italic text-neutral-600 font-bold py-6 px-2">[SYSTEM] Listening for active engine loop logs...</p>
            ) : (
              auditLogs.map(log => (
                <div key={log.id} className="hover:bg-neutral-900/60 p-1 rounded-sm leading-normal">
                  <span className="text-[#FF5F29] font-bold">[{new Date(log.created_at).toLocaleTimeString()}]</span>{' '}
                  <span className="text-emerald-500 font-bold">[USER:{log.username}]</span>{' '}
                  <span className="text-[#6B6B6B] font-bold">[IP:{log.ipAddress || '127.0.0.1'}]</span>{' '}
                  <span className="text-neutral-200">{log.action}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

    </div>
  );
}
