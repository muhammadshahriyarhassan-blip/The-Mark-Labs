import { useState, FormEvent } from 'react';
import {
  Search,
  Filter,
  Plus,
  Sliders,
  DollarSign,
  Activity,
  Check,
  User,
  Calendar,
  X,
  Trash2,
  CheckSquare,
  ClipboardList,
  Flame,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface DBLead {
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
  leadScore?: number;
  dealValue?: number;
  owner?: string;
  nextFollowUp?: string;
  notes?: { id: string; content: string; createdBy: string; createdAt: string }[];
}

interface CrmPipelineProps {
  leads: DBLead[];
  adminToken: string;
  adminUser: string;
  onRefresh: () => void;
  onDeleteLead: (id: string) => void;
}

export default function CrmPipeline({ leads, adminToken, adminUser, onRefresh, onDeleteLead }: CrmPipelineProps) {
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<DBLead | null>(null);
  const [newNoteContent, setNewNoteContent] = useState('');
  
  // Quick inline creation
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLName, setNewLName] = useState('');
  const [newLEmail, setNewLEmail] = useState('');
  const [newLCompany, setNewLCompany] = useState('');
  const [newLValue, setNewLValue] = useState('5000');

  // Quick inline task creation
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');

  const handleCreateLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newLName || !newLEmail || !newLCompany) return;

    try {
      const response = await fetch('/api/admin/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          name: newLName,
          email: newLEmail,
          company: newLCompany,
          dealValue: Number(newLValue),
          priority: 'medium',
          leadScore: 50,
          owner: adminUser
        })
      });

      if (response.ok) {
        setNewLName('');
        setNewLEmail('');
        setNewLCompany('');
        setShowAddLead(false);
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to create custom CRM lead profile:', err);
    }
  };

  const handleUpdateLeadParam = async (id: string, updates: Partial<DBLead>) => {
    try {
      const response = await fetch(`/api/admin/leads/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        onRefresh();
        if (selectedLead && selectedLead.id === id) {
          const fresh = await response.json();
          setSelectedLead(fresh);
        }
      }
    } catch (err) {
      console.error('Error updating lead param:', err);
    }
  };

  const handleAddTimelineNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteContent.trim()) return;

    try {
      const response = await fetch(`/api/admin/leads/${selectedLead.id}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ content: newNoteContent })
      });
      if (response.ok) {
        setNewNoteContent('');
        onRefresh();
        
        // Manual sync on the local sheet
        const freshNote = await response.json();
        const updatedNotes = [freshNote, ...(selectedLead.notes || [])];
        setSelectedLead({ ...selectedLead, notes: updatedNotes });
      }
    } catch (err) {
      console.error('Error logging notes stream:', err);
    }
  };

  const handleScheduleLeadTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !taskTitle || !taskDueDate) return;

    try {
      const response = await fetch('/api/admin/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          leadId: selectedLead.id,
          title: taskTitle,
          dueDate: taskDueDate,
          assignee: adminUser,
          priority: 'high'
        })
      });
      if (response.ok) {
        setTaskTitle('');
        setTaskDueDate('');
        alert('Action Task scheduled successfully for lead follow-up.');
      }
    } catch (err) {
      console.error('Task logging exception:', err);
    }
  };

  const handleConvertLeadToContract = async (id: string) => {
    if (!confirm('This action shifts the strategy lead, generates an active contract instance, and routes credentials to the private Client Portal. Transition lead profile?')) return;

    try {
      const response = await fetch(`/api/admin/leads/${id}/convert`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (response.ok) {
        setSelectedLead(null);
        onRefresh();
        alert('Inbound Prospect successfully transitioned to active Corporate Contract client. Access portal logins to provision credentials.');
      } else {
        const err = await response.json();
        alert(`Transition failed: ${err.error || 'Server error'}`);
      }
    } catch (err) {
      console.error('CRITICAL transition fault:', err);
    }
  };

  // Filter logic
  const filtered = leads.filter(l => {
    const term = search.toLowerCase();
    const matchText =
      l.name.toLowerCase().includes(term) ||
      l.company.toLowerCase().includes(term) ||
      l.email.toLowerCase().includes(term) ||
      l.industry.toLowerCase().includes(term);

    const val = l.dealValue || 0;
    if (filterPriority === 'highVal') return matchText && val >= 10000;
    if (filterPriority === 'lowVal') return matchText && val < 5000;
    return matchText;
  });

  const columns: { title: string; stage: DBLead['status']; style: string }[] = [
    { title: 'New Opportunities', stage: 'new', style: 'border-t-2 border-red-500/80 bg-red-950/5' },
    { title: 'Contact Established', stage: 'contacted', style: 'border-t-2 border-amber-500/80 bg-amber-950/5' },
    { title: 'System Audited / Qualified', stage: 'qualified', style: 'border-t-2 border-emerald-500/80 bg-emerald-950/5' },
    { title: 'Disqualified Loops', stage: 'disqualified', style: 'border-t-2 border-neutral-700 bg-neutral-900/5' },
    { title: 'Retention Archive', stage: 'archived', style: 'border-t-2 border-[#FF5F29]/80 bg-[#FF5F29]/5' }
  ];

  return (
    <div className="font-sans">
      
      {/* FILTER CONTROL BAR */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between pb-6 border-b border-white/5 mb-6">
        <div className="flex items-center gap-3 flex-grow max-w-md">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Filter lead records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#1a1a1a] text-xs rounded border border-white/10 pl-10 pr-4 py-2 text-white outline-none focus:border-[#FF5F29]"
            />
          </div>
          <button
            onClick={() => setShowAddLead(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#FF5F29] border border-[#FF5F29] hover:bg-[#CC3D0A] rounded text-[#FAFAF8] text-xs font-mono font-medium uppercase cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Lead</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-neutral-900 rounded p-1 border border-white/5 font-mono text-tiny">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                viewMode === 'kanban' ? 'bg-[#FF5F29] text-white font-bold' : 'text-neutral-400'
              }`}
            >
              KANBAN PIPELINE
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                viewMode === 'table' ? 'bg-[#FF5F29] text-white font-bold' : 'text-neutral-400'
              }`}
            >
              LEDGER SHEET
            </button>
          </div>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-[#1a1a1a] border border-white/10 rounded px-3 py-2 text-xs text-white uppercase font-mono cursor-pointer"
          >
            <option value="all">Toggle: All Values</option>
            <option value="highVal">Val &ge; $10,000</option>
            <option value="lowVal">Val &lt; $5,000</option>
          </select>
        </div>
      </div>

      {/* MODAL: ADD CUSTOM LEAD */}
      {showAddLead && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 backdrop-blur-xs p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#141414] border border-white/10 p-6 rounded relative"
          >
            <button onClick={() => setShowAddLead(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-md font-bold mb-4">Manual CRM Lead Admission</h3>
            
            <form onSubmit={handleCreateLeadSubmit} className="flex flex-col gap-3 text-xs">
              <div className="flex flex-col gap-1">
                <label className="text-[#6B6B6B] font-mono [font-size:9px] font-bold uppercase">Prospect Name</label>
                <input
                  type="text"
                  value={newLName}
                  onChange={(e) => setNewLName(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  placeholder="e.g., Haris Malik"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[#6B6B6B] font-mono [font-size:9px] font-bold uppercase">Operational Firm Email</label>
                <input
                  type="email"
                  value={newLEmail}
                  onChange={(e) => setNewLEmail(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  placeholder="e.g., info@firm.com"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[#6B6B6B] font-mono [font-size:9px] font-bold uppercase">Company Name</label>
                <input
                  type="text"
                  value={newLCompany}
                  onChange={(e) => setNewLCompany(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white"
                  placeholder="e.g., Malik Fast Food DHA"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[#6B6B6B] font-mono [font-size:9px] font-bold uppercase">Target Deal Retainer ($ Value)</label>
                <input
                  type="number"
                  value={newLValue}
                  onChange={(e) => setNewLValue(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/5 rounded px-3 py-2 text-white font-mono"
                  placeholder="5000"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="mt-2 py-3 bg-[#FF5F29] text-white font-mono text-[10px] uppercase font-bold rounded-sm hover:bg-[#CC3D0A] cursor-pointer"
              >
                Insert CRM Record
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* KANBAN PIPEBOARD REPRESENTATION */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto select-none items-start" style={{ minHeight: '600px' }}>
          {columns.map((col, index) => {
            const columnLeads = filtered.filter(l => l.status === col.stage);
            const accumulativeValue = columnLeads.reduce((su, l) => su + (l.dealValue || 0), 0);

            return (
              <div key={index} className={`p-4 rounded border border-white/5 flex flex-col gap-3 min-w-[210px] ${col.style}`}>
                <div className="flex justify-between items-start border-b border-white/5 pb-2">
                  <div>
                    <h4 className="text-xxs font-mono uppercase tracking-widest text-neutral-400 font-bold leading-normal">{col.title}</h4>
                    <p className="font-mono text-xxs font-bold text-[#FF5F29] mt-0.5">${accumulativeValue.toLocaleString()}</p>
                  </div>
                  <span className="text-[9px] font-mono bg-neutral-900 border border-white/5 text-neutral-400 rounded-full px-2 py-0.5">{columnLeads.length}</span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {columnLeads.length === 0 ? (
                    <p className="text-[10px] text-[#6B6B6B] italic py-4 text-center">Empty stage...</p>
                  ) : (
                    columnLeads.map(lead => (
                      <div
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className="bg-neutral-900 hover:bg-[#1a1a1a] border border-[#fafaf8]/5 hover:border-[#FF5F29]/30 p-3.5 rounded shadow-sm cursor-pointer transition-all flex flex-col gap-2"
                      >
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <span className="font-sans text-xs text-white font-bold truncate max-w-[130px]">{lead.name}</span>
                            <span className="text-[8px] font-mono bg-[#FF5F29]/5 text-[#FF5F29] border border-[#FF5F29]/10 px-1.5 rounded">{lead.leadScore || 50} pts</span>
                          </div>
                          <span className="text-[10px] text-neutral-400 font-sans block truncate mt-0.5">{lead.company}</span>
                        </div>

                        <div className="flex justify-between items-center text-[9px] border-t border-white/5 pt-2 font-mono">
                          <span className="text-emerald-400 font-bold">${(lead.dealValue || 5000).toLocaleString()}</span>
                          <span className="text-neutral-500 uppercase">{lead.owner || 'unassigned'}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE LIST SHEET REPRESENTATION */
        <div className="overflow-x-auto bg-[#1c1c1c] border border-white/5 rounded">
          <table className="w-full text-left text-xs text-neutral-300">
            <thead>
              <tr className="bg-neutral-900 border-b border-white/10 font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                <th className="p-3">Client Prospect</th>
                <th className="p-3">Company</th>
                <th className="p-3">Budget Map</th>
                <th className="p-3">Attributed Value</th>
                <th className="p-3">Pipeline status</th>
                <th className="p-3">Representative Owner</th>
                <th className="p-3">Admissions Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(l => (
                <tr
                  key={l.id}
                  onClick={() => setSelectedLead(l)}
                  className="border-b border-neutral-900 hover:bg-neutral-950 hover:cursor-pointer transition-colors"
                >
                  <td className="p-3">
                    <p className="font-bold text-white leading-normal">{l.name}</p>
                    <p className="text-[10px] text-neutral-500 font-mono italic">{l.email}</p>
                  </td>
                  <td className="p-3 font-semibold text-neutral-400">{l.company}</td>
                  <td className="p-3 font-mono text-neutral-400">{l.budget}</td>
                  <td className="p-3 font-mono text-emerald-400 font-bold">${(l.dealValue || 5000).toLocaleString()}</td>
                  <td className="p-3">
                    <span className="text-[8px] font-mono bg-neutral-950 border border-white/5 rounded px-2 py-0.5 uppercase tracking-wide inline-block">{l.status}</span>
                  </td>
                  <td className="p-3 font-mono text-neutral-400">{l.owner || 'unassigned'}</td>
                  <td className="p-3 text-neutral-500">{new Date(l.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* LEAD DETAILED PROFILE SLIDE SHEET */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-y-0 right-0 z-55 w-full max-w-md bg-[#141414] border-l border-white/10 shadow-2xl p-6 flex flex-col gap-5 overflow-y-auto font-sans text-xs">
            <div className="flex justify-between items-start pb-3 border-b border-neutral-800">
              <div>
                <h3 className="text-md font-bold text-white leading-tight">{selectedLead.name}</h3>
                <p className="font-mono text-xxs text-[#FF5F29] capitalize tracking-wide mt-0.5">{selectedLead.company} • {selectedLead.status}</p>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-neutral-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* PIPELINE STAGE ACTIONS */}
            <div className="flex flex-col gap-1 bg-[#1c1c1c] border border-white/5 p-3 rounded">
              <span className="font-mono [font-size:9px] uppercase tracking-wider text-[#6B6B6B] font-bold">Advance Pipeline stage</span>
              <div className="grid grid-cols-5 gap-1.5 mt-2 font-mono">
                {(['new', 'contacted', 'qualified', 'disqualified', 'archived'] as DBLead['status'][]).map(st => (
                  <button
                    key={st}
                    onClick={() => handleUpdateLeadParam(selectedLead.id, { status: st })}
                    className={`py-1.5 rounded-sm uppercase [font-size:8px] font-bold hover:bg-[#FF5F29] hover:text-white transition-all cursor-pointer ${
                      selectedLead.status === st ? 'bg-[#FF5F29] text-white font-extrabold' : 'bg-[#141414] text-neutral-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* PRE-QUALIFICATION META CARD */}
            <div className="bg-neutral-900 border border-white/5 p-4 rounded flex flex-col gap-3">
              <h4 className="font-serif text-xs font-bold text-white border-b border-white/5 pb-1 flex justify-between">
                <span>Diagnostic Parameters</span>
                <span className="font-mono [font-size:9px] text-neutral-500 py-0.5 px-1 bg-black/60 rounded">SRC: {selectedLead.source ? 'Form Ingress' : 'CRM Operator'}</span>
              </h4>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div>
                  <p className="text-[#6B6B6B] font-mono [font-size:9px] uppercase">Owner Assigned</p>
                  <select
                    value={selectedLead.owner || 'unassigned'}
                    onChange={(e) => handleUpdateLeadParam(selectedLead.id, { owner: e.target.value })}
                    className="bg-[#141414] border border-white/5 text-white/80 rounded px-2 py-1 mt-0.5 font-mono cursor-pointer"
                  >
                    <option value="unassigned">Unassigned</option>
                    <option value={adminUser}>{adminUser} (You)</option>
                    <option value="malik_marketing">Haris Malik</option>
                    <option value="director_mark">Growth Director</option>
                  </select>
                </div>
                <div>
                  <p className="text-[#6B6B6B] font-mono [font-size:9px] uppercase">Priority Priority</p>
                  <select
                    value={selectedLead.timeline || 'medium'}
                    onChange={(e) => handleUpdateLeadParam(selectedLead.id, { timeline: e.target.value })}
                    className="bg-[#141414] border border-white/5 text-white/80 rounded px-2 py-1 mt-0.5 font-mono cursor-pointer"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High priority</option>
                  </select>
                </div>
                <div>
                  <p className="text-[#6B6B6B] font-mono [font-size:9px] uppercase">Lead score points</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={selectedLead.leadScore || 50}
                      onChange={(e) => handleUpdateLeadParam(selectedLead.id, { leadScore: Number(e.target.value) })}
                      className="w-20 cursor-w-resize"
                    />
                    <span className="font-mono font-bold text-white text-[10px]">{selectedLead.leadScore || 50} pts</span>
                  </div>
                </div>
                <div>
                  <p className="text-[#6B6B6B] font-mono [font-size:9px] uppercase">Deal Retainer Value</p>
                  <input
                    type="number"
                    value={selectedLead.dealValue || 5000}
                    onChange={(e) => handleUpdateLeadParam(selectedLead.id, { dealValue: Number(e.target.value) })}
                    className="bg-[#141414] border border-white/5 text-emerald-400 font-mono rounded px-2 py-0.5 width-24 mt-0.5 font-bold"
                  />
                </div>
              </div>
              
              <div className="border-t border-white/5 pt-2 text-[10.5px] leading-relaxed text-neutral-400">
                <p><strong className="text-white">Email channel:</strong> {selectedLead.email}</p>
                <p><strong className="text-white">Contact Phone:</strong> {selectedLead.phone || 'None listed'}</p>
                <p><strong className="text-white">Est. Budget:</strong> {selectedLead.budget || 'Undisclosed'}</p>
                {selectedLead.message && (
                  <div className="bg-neutral-950 p-2.5 rounded text-xxs mt-2 max-h-24 overflow-y-auto">
                    <strong className="text-white block font-serif">Original strategic message request:</strong>
                    "{selectedLead.message}"
                  </div>
                )}
              </div>
            </div>

            {/* CONVERT LEAD BUTTON GATE */}
            {selectedLead.status !== 'won' && (
              <button
                onClick={() => handleConvertLeadToContract(selectedLead.id)}
                className="py-3 bg-emerald-500 border border-emerald-500 hover:bg-emerald-600 text-white font-mono text-[10px] uppercase font-bold rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg active:translate-y-0 text-center"
              >
                <Award className="w-4 h-4 animate-bounce" />
                <span>TRANSITION TO ACTIVE CONTRACT CLIENT PORTAL</span>
              </button>
            )}

            {/* TASK SCHEDULER */}
            <div className="bg-[#1a1a1a]/40 border border-white/5 p-4 rounded">
              <h4 className="font-mono [font-size:9px] uppercase text-[#6B6B6B] font-bold pb-1.5 border-b border-neutral-800 mb-2.5">Schedule CRM action task</h4>
              <form onSubmit={handleScheduleLeadTask} className="flex gap-2 flex-wrap sm:flex-nowrap">
                <input
                  type="text"
                  placeholder="Task briefing title..."
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="bg-[#141414] border border-white/5 rounded px-2.5 py-1.5 text-xs text-white placeholder-neutral-600 flex-grow"
                  required
                />
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="bg-[#141414] border border-white/5 rounded px-2 py-1 text-xs text-white font-mono"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#FF5F29] text-white font-mono text-xxs font-bold px-3 py-1.5 rounded cursor-pointer shrink-0 uppercase"
                >
                  Create
                </button>
              </form>
            </div>

            {/* COLLAB TIMELINE NOTES */}
            <div>
              <h4 className="font-serif text-sm font-bold text-white mb-2.5 pb-1 border-b border-neutral-800">CRM Collaborative timeline NOTES</h4>
              
              <form onSubmit={handleAddTimelineNote} className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Add administrative follow-up timeline comment..."
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="bg-[#1c1c1c] border border-white/10 rounded px-3 py-2 text-xs flex-grow text-white outline-none focus:border-[#FF5F29]"
                  required
                />
                <button type="submit" className="bg-[#FF5F29] px-4 text-xs font-mono font-bold uppercase rounded cursor-pointer hover:bg-[#CC3D0A]">Post Note</button>
              </form>

              <div className="flex flex-col gap-2.5 text-xxs">
                {!selectedLead.notes || selectedLead.notes.length === 0 ? (
                  <p className="italic text-[#6B6B6B] text-[10px]">No follow-up activity timelined.</p>
                ) : (
                  selectedLead.notes.map(note => (
                    <div key={note.id} className="bg-[#1c1c1c]/40 border border-[#fafaf8]/5 p-3 rounded-sm">
                      <p className="font-light text-neutral-300 leading-relaxed font-sans">{note.content}</p>
                      <div className="flex justify-between items-center text-[9px] text-[#6B6B6B] font-mono border-t border-white/5 mt-1.5 pt-1.5">
                        <span className="uppercase text-[#FF5F29] font-bold">Posted by: {note.createdBy}</span>
                        <span>{new Date(note.createdAt).toLocaleDateString()} {new Date(note.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-auto border-t border-neutral-800 pt-3">
              <button
                onClick={() => { if (confirm('Delete CRM Prospect record and ledger mapping?')) { onDeleteLead(selectedLead.id); setSelectedLead(null); } }}
                className="flex items-center gap-1 font-mono [font-size:9px] tracking-wide text-red-500 hover:text-red-400 hover:underline cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete CRM Record Permanently</span>
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
