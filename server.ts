import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';

const app = express();
const PORT = 3000;

// High limits for handling fluid Base64 image and media uploads securely
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// In-memory active administrative sessions (Safe and iframe friendly)
const activeSessions = new Map<string, { username: string; expiresAt: number; role: string; }>();

// In-memory active client portal sessions
const activeClientSessions = new Map<string, { clientUserId: string; clientId: string; username: string; role: 'client_admin' | 'client_viewer'; expiresAt: number; }>();

// Simple anti-spam submission registry (IP-based, tracking submissions in last 2 minutes)
const submitTimestamps = new Map<string, number>();

// Make sure public uploads directory exists for image storage
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
try {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch (err) {
  console.error('Failed to pre-create public uploads directory:', err);
}

// ==========================================
// OUTBOUND WEBHOOK EMITTER HELPER
// ==========================================
function emitWebhookEvent(event: string, payload: any) {
  db.logActivity(event, `System event emitted: ${event} for ${payload.name || payload.company || payload.title || payload.id || 'unnamed'}`);
  
  const settings = db.getIntegrationSettings();
  if (settings && settings.webhookUrl && settings.webhookUrl.startsWith('http')) {
    fetch(settings.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'TheMarkLabs-GrowthSystem' },
      body: JSON.stringify({ event, timestamp: new Date().toISOString(), payload })
    })
      .then(async (res) => {
        const text = await res.text();
        db.logWebhook(event, payload, res.ok ? 'success' : 'failed', `HTTP ${res.status}: ${text.substring(0, 500)}`);
      })
      .catch((err) => {
        db.logWebhook(event, payload, 'failed', `Connection error: ${err.message || 'Timeout'}`);
      });
  }
}

// ==========================================
// MIDDLEWARES
// ==========================================

// Authenticated Admin Guard Middleware
function adminGuard(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing session token.' });
  }

  const token = authHeader.replace('Bearer ', '');
  const session = activeSessions.get(token);

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Invalid session.' });
  }

  if (Date.now() > session.expiresAt) {
    activeSessions.delete(token);
    return res.status(401).json({ error: 'Unauthorized: Session expired.' });
  }

  // Extend session duration on interaction (sliding expiration)
  session.expiresAt = Date.now() + 60 * 60 * 1000; // 1 hour sliding time
  (req as any).adminUser = session.username;
  (req as any).adminRole = session.role;
  next();
}

// Role Authorization Guard Decorator Helper
function requireRoles(allowedRoles: ('super_admin' | 'manager' | 'analyst' | 'sales')[]) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const role = (req as any).adminRole || 'sales';
    if (!allowedRoles.includes(role as any)) {
      return res.status(403).json({
        error: `Permission Denied: Your staff role '${role}' has insufficient privileges for this operational dashboard task.`
      });
    }
    next();
  };
}

// Client Portal Authenticated Guard Middleware
function clientGuard(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing client portal session token.' });
  }

  const token = authHeader.replace('Bearer ', '');
  const session = activeClientSessions.get(token);

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Invalid client portal session.' });
  }

  if (Date.now() > session.expiresAt) {
    activeClientSessions.delete(token);
    return res.status(401).json({ error: 'Unauthorized: Client session expired.' });
  }

  // Extend session
  session.expiresAt = Date.now() + 2 * 60 * 60 * 1000; // 2 hour sliding time
  (req as any).clientUser = session;
  next();
}

// ==========================================
// PUBLIC API ENDPOINTS
// ==========================================

// Submit Inbound Lead
app.post('/api/submit-lead', (req, res) => {
  const clientIp = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  const lastSubmit = submitTimestamps.get(String(clientIp));

  // 120-second anti-spam delay
  if (lastSubmit && Date.now() - lastSubmit < 120 * 1000) {
    return res.status(429).json({
      error: 'Security Rate-Limit Warning: Duplicate spam submission detected. Please wait 120 seconds before submitting another strategy query.'
    });
  }

  const {
    name,
    email,
    phone,
    company,
    website,
    country,
    industry,
    budget,
    services_needed,
    goals,
    current_marketing,
    timeline,
    message
  } = req.body;

  // Validation
  if (!name || !email || !company || !message) {
    return res.status(400).json({ error: 'Required fields missing: Name, Email, Company, and inquiry Message are required.' });
  }

  // Safe Input Sanitization
  const leadData = {
    name: String(name).trim().substring(0, 100),
    email: String(email).trim().toLowerCase().substring(0, 100),
    phone: String(phone || '').trim().substring(0, 30),
    company: String(company).trim().substring(0, 120),
    website: String(website || '').trim().substring(0, 150),
    country: String(country || 'Pakistan').trim().substring(0, 100),
    industry: String(industry || 'Other').trim().substring(0, 120),
    budget: String(budget || 'Undisclosed').trim().substring(0, 100),
    services_needed: Array.isArray(services_needed) ? services_needed.map(String) : [],
    goals: String(goals || '').trim().substring(0, 1000),
    current_marketing: String(current_marketing || '').trim().substring(0, 1000),
    timeline: String(timeline || '').trim().substring(0, 100),
    message: String(message).trim().substring(0, 2000),
    source: String(req.headers.referer || req.headers.host || 'Direct Landing Page')
  };

  // Register timestamps to protect endpoint from bots
  submitTimestamps.set(String(clientIp), Date.now());

  // Store in MicroDB
  const newLead = db.addLead(leadData);
  
  // Audits
  db.logAudit('visitor', 'lead_creation', `Lead submitted via form: ${newLead.name} from company ${newLead.company}`, String(clientIp));

  // Trigger outbound webhook automation
  emitWebhookEvent('lead.created', newLead);

  // Business simulation email notification dump
  console.log(`
========================================
🚨 NEW STRATEGY LEAD SUBMITTED (Email Dispatcher Triggered)
========================================
Timestamp: ${newLead.created_at}
Lead ID: ${newLead.id}
Source: ${newLead.source}

Prospect Information:
- Name: ${newLead.name}
- Email: ${newLead.email}
- Phone: ${newLead.phone}
- Company: ${newLead.company}
- Website: ${newLead.website}
- Country: ${newLead.country}
- Industry: ${newLead.industry}

Strategy Qualification Parameters:
- Est. Monthly Budget: ${newLead.budget}
- System Selection: ${newLead.services_needed.join(', ') || 'None selected'}
- Growth Timeline: ${newLead.timeline}
- Core Growth Goals: ${newLead.goals}
- Current Operational Marketing: ${newLead.current_marketing}

Prospect Message:
"${newLead.message}"

[ACTION TRIGGERED]: Auto-respond confirmation sent to ${newLead.email}. Lead queued in admin panel.
========================================
  `);

  res.status(201).json({
    success: true,
    message: 'Strategy request successfully logged. Your qualified booking pipeline is now unlocked.',
    leadId: newLead.id
  });
});

// Fetch Content (Services, Industries, Testimonials, Insights, Case Studies)
app.get('/api/content', (req, res) => {
  const type = req.query.type as any;
  const slug = req.query.slug as string;

  if (!type) {
    return res.status(400).json({ error: 'Query parameters of type: "services" | "industries" | "case_studies" | "insights" | "testimonials" are required.' });
  }

  // Get content list from Database
  let items = db.getContent(type);

  // Filter out unpublished contents for the public page access
  items = items.filter(i => i.is_published);

  if (slug) {
    const single = items.find(i => i.slug === slug);
    if (!single) {
      return res.status(404).json({ error: `Content slug "${slug}" not found in collection "${type}".` });
    }
    return res.json(single);
  }

  res.json(items);
});

// Fetch SEO Meta details for a page or custom path overrides
app.get('/api/seo', (req, res) => {
  const route = (req.query.route as string) || 'global';
  const seo = db.getSeoByRoute(route) || db.getSeoByRoute('global');
  if (!seo) {
    return res.status(404).json({ error: 'SEO values not found' });
  }
  res.json(seo);
});

// ==========================================
// CLIENT PORTAL ACCESS ENDPOINTS
// ==========================================

// Client Login
app.post('/api/client/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Client credentials required.' });
  }

  const cleanUser = String(username).toLowerCase().trim();
  const cUsers = db.getClientUsers();
  const foundUser = cUsers.find(cu => cu.username === cleanUser);

  if (!foundUser) {
    return res.status(401).json({ error: 'Authentication failed: Invalid portal credentials.' });
  }

  const match = db.verifyAdminPassword(password, foundUser.passwordHash);
  if (!match) {
    return res.status(401).json({ error: 'Authentication failed: Invalid portal credentials.' });
  }

  const clientObj = db.getClientById(foundUser.clientId);
  if (!clientObj) {
    return res.status(404).json({ error: 'Error: Client entity configuration mismatch.' });
  }

  const token = 'client-token-' + Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
  const expiresAt = Date.now() + 2 * 60 * 60 * 1000; // 2 hour lifespan

  activeClientSessions.set(token, {
    clientUserId: foundUser.id,
    clientId: foundUser.clientId,
    username: foundUser.username,
    role: foundUser.role,
    expiresAt
  });

  const clientIp = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  db.logAudit(foundUser.username, 'client_portal_login', `Client portal user logged in for: ${clientObj.name}`, String(clientIp));

  res.json({
    success: true,
    token,
    user: {
      username: foundUser.username,
      role: foundUser.role,
      clientId: foundUser.clientId,
      clientName: clientObj.name
    }
  });
});

// Query Client Session state
app.get('/api/client/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ authenticated: false });
  }

  const token = authHeader.replace('Bearer ', '');
  const session = activeClientSessions.get(token);

  if (!session || Date.now() > session.expiresAt) {
    if (session) activeClientSessions.delete(token);
    return res.status(401).json({ authenticated: false });
  }

  const clientObj = db.getClientById(session.clientId);
  res.json({
    authenticated: true,
    user: {
      username: session.username,
      role: session.role,
      clientId: session.clientId,
      clientName: clientObj?.name || 'Partner Account'
    }
  });
});

// Client Logout
app.post('/api/client/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.replace('Bearer ', '');
    const session = activeClientSessions.get(token);
    if (session) {
      db.logAudit(session.username, 'client_portal_logout', 'Client checked out from portal.', req.ip || 'unknown');
    }
    activeClientSessions.delete(token);
  }
  res.json({ success: true, message: 'Portal connection cleared.' });
});

// Client Modify Password
app.post('/api/client/reset-password', clientGuard, (req, res) => {
  const session = (req as any).clientUser;
  const { newPassword } = req.body;
  if (!newPassword || newPassword.trim().length < 6) {
    return res.status(400).json({ error: 'Password changes require at least 6 characters.' });
  }

  const isOk = db.updateClientUserPassword(session.clientUserId, newPassword);
  if (!isOk) {
    return res.status(500).json({ error: 'Password update processing error.' });
  }

  db.logAudit(session.username, 'client_password_reset', 'Successfully updated client credentials.', req.ip || 'unknown');
  res.json({ success: true, message: 'Portal access credentials updated successfully.' });
});

// Client Portal Overview Dashboard (SECURELY CLIENT ISOLATED)
app.get('/api/client/overview', clientGuard, (req, res) => {
  const session = (req as any).clientUser;
  const clientId = session.clientId;

  const clientObj = db.getClientById(clientId);
  const projects = db.getProjects().filter(p => p.clientId === clientId);
  const deliverables = db.getDeliverables().filter(d => {
    return projects.some(p => p.id === d.projectId);
  });
  const reports = db.getReports().filter(r => r.clientId === clientId && r.isPublished);
  const invoices = db.getInvoices().filter(inv => inv.clientId === clientId);
  const announcements = db.getAnnouncements().filter(ann => ann.clientId === clientId || ann.clientId === 'all');

  res.json({
    client: clientObj,
    projects,
    deliverables,
    reports,
    invoices,
    announcements
  });
});

// Client Portal Metrics Engine (SECURELY CLIENT ISOLATED)
app.get('/api/client/metrics', clientGuard, (req, res) => {
  const session = (req as any).clientUser;
  const clientId = session.clientId;
  const metrics = db.getCampaignMetrics().filter(m => m.clientId === clientId);
  res.json(metrics);
});

// ==========================================
// SECURE ADMIN MANAGEMENT ENDPOINTS
// ==========================================

// Check if setup is required
app.get('/api/admin/setup-required', (req, res) => {
  const admins = db.getAdmins();
  res.json({ required: admins.length === 0 });
});

// Force Initial setup admin
app.post('/api/admin/setup', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password fields are required.' });
  }

  const admins = db.getAdmins();
  if (admins.length > 0) {
    return res.status(403).json({ error: 'An administrator account is already active. Initial setup is locked.' });
  }

  const customUsername = String(username).trim();
  const customPassword = String(password).trim();

  if (customUsername.length < 3 || customPassword.length < 6) {
    return res.status(400).json({ error: 'Validation failed: Username must be 3+ chars, and Password 6+ chars.' });
  }

  const newAdmin = db.addAdmin(customUsername, customPassword, 'super_admin');
  db.logAudit(customUsername, 'account_initialization', 'Initial super admin setup created.', req.ip || 'unknown');

  res.status(201).json({ success: true, message: 'Administrator profile initialized successfully.', adminId: newAdmin.id });
});

// Login Panel authenticate
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Credentials omitted.' });
  }

  const cleanUsername = String(username).toLowerCase().trim();
  const admins = db.getAdmins();
  const foundAdmin = admins.find(a => a.username === cleanUsername);

  if (!foundAdmin) {
    return res.status(401).json({ error: 'Authentication failed. Username or password incorrect.' });
  }

  const flagIsValid = db.verifyAdminPassword(password, foundAdmin.passwordHash);
  if (!flagIsValid) {
    return res.status(401).json({ error: 'Authentication failed. Username or password incorrect.' });
  }

  // Create an active session token (robust state tracker)
  const token = 'token-' + Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
  const hourExpires = Date.now() + 60 * 60 * 1000; // 1 Hour lifespan

  activeSessions.set(token, {
    username: foundAdmin.username,
    role: foundAdmin.role || 'super_admin',
    expiresAt: hourExpires
  });

  db.logAudit(foundAdmin.username, 'admin_login', 'Dashboard console access authenticated.', req.ip || 'unknown');

  res.json({
    success: true,
    token,
    user: {
      username: foundAdmin.username,
      role: foundAdmin.role || 'super_admin'
    }
  });
});

// Query user login state
app.get('/api/admin/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ authenticated: false });
  }

  const token = authHeader.replace('Bearer ', '');
  const session = activeSessions.get(token);

  if (!session || Date.now() > session.expiresAt) {
    if (session) activeSessions.delete(token);
    return res.status(401).json({ authenticated: false });
  }

  res.json({
    authenticated: true,
    user: {
      username: session.username,
      role: session.role
    }
  });
});

// Logout session
app.post('/api/admin/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.replace('Bearer ', '');
    const session = activeSessions.get(token);
    if (session) {
      db.logAudit(session.username, 'admin_logout', 'User disconnected session.', req.ip || 'unknown');
    }
    activeSessions.delete(token);
  }
  res.json({ success: true, message: 'Disconnected session successfully.' });
});

// ==========================================
// SECURED CONTENT AND LEAD CRUD ENDPOINTS
// ==========================================

// Leads CRUD
app.get('/api/admin/leads', adminGuard, (req, res) => {
  res.json(db.getLeads());
});

app.post('/api/admin/leads', adminGuard, requireRoles(['super_admin', 'manager', 'sales']), (req, res) => {
  const { name, email, company, phone, website, industry, budget, target, dealValue, priority, leadScore, owner, message } = req.body;
  if (!name || !email || !company) {
    return res.status(400).json({ error: 'Required: Name, Email and Company Name are requested to log CRM profile.' });
  }

  const newLead = db.addLead({
    name,
    email,
    phone: phone || '',
    company,
    website: website || '',
    country: 'Pakistan',
    industry: industry || 'Other',
    budget: budget || '$5,000 /mo',
    services_needed: [],
    goals: '',
    current_marketing: '',
    timeline: '1 Month',
    message: message || 'Manually logged in CRM console.',
    source: 'Manual CRM Entry'
  });

  // Edit custom detail parameters instantly
  db.updateLead(newLead.id, {
    dealValue: Number(dealValue || 5000),
    priority: priority || 'medium',
    leadScore: Number(leadScore || 50),
    owner: owner || (req as any).adminUser || 'unassigned'
  });

  db.logAudit((req as any).adminUser, 'lead_created_manual', `Lead logged manually for: ${name} (${company})`, req.ip || 'unknown');
  res.status(201).json(newLead);
});

// Bulk Lead Edit & CRM Pipeline State Change
app.put('/api/admin/leads/:id', adminGuard, requireRoles(['super_admin', 'manager', 'sales']), (req, res) => {
  const leadId = req.params.id;
  const lead = db.getLeadById(leadId);
  if (!lead) return res.status(404).json({ error: 'Target Lead profile not resolved.' });

  const oldStage = lead.status;
  const updated = db.updateLead(leadId, req.body);

  if (!updated) return res.status(500).json({ error: 'Failed to update CRM parameters.' });

  // If status / stage altered, emit integrations webhook and seed action logs
  if (req.body.status && req.body.status !== oldStage) {
    db.logActivity('lead.stage_changed', `Lead ${updated.name} tracking advanced from [${oldStage}] to [${updated.status}].`);
    emitWebhookEvent('lead.stage_changed', { lead: updated, previous_stage: oldStage });

    // Auto trigger notification to owner if assigned
    if (updated.owner && updated.owner !== 'unassigned') {
      db.createNotification(updated.owner, 'Lead Stage Advanced', `Your lead campaign "${updated.name}" (${updated.company}) is now [${updated.status}].`);
    }
  }

  db.logAudit((req as any).adminUser, 'lead_properties_edited', `Lead properties updated for: ${updated.name}`, req.ip || 'unknown');
  res.json(updated);
});

// Add internal notes to Lead timeline
app.post('/api/admin/leads/:id/notes', adminGuard, requireRoles(['super_admin', 'manager', 'sales']), (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) return res.status(400).json({ error: 'Empty notes body.' });

  const lead = db.getLeadById(req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead profile not resolved.' });

  const noteObj = {
    id: 'note-' + crypto.randomUUID(),
    content: String(content).trim(),
    createdBy: (req as any).adminUser,
    createdAt: new Date().toISOString()
  };

  lead.notes = lead.notes || [];
  lead.notes.unshift(noteObj);
  lead.lastActivityAt = new Date().toISOString();
  db.updateLead(lead.id, { notes: lead.notes });

  res.status(201).json(noteObj);
});

// Convert Lead directly to Active Client record
app.post('/api/admin/leads/:id/convert', adminGuard, requireRoles(['super_admin', 'manager', 'sales']), (req, res) => {
  const leadId = req.params.id;
  const clientObj = db.convertLeadToClient(leadId);

  if (!clientObj) return res.status(404).json({ error: 'Target inbound lead not found.' });

  db.updateLead(leadId, { status: 'won' });
  db.logAudit((req as any).adminUser, 'lead_converted_to_client', `Lead converted to active contract: ${clientObj.name}`, req.ip || 'unknown');
  
  emitWebhookEvent('client.created', clientObj);

  res.json({ success: true, message: `Successfully converted to enterprise client profile and portal access routed.`, client: clientObj });
});

app.delete('/api/admin/leads/:id', adminGuard, requireRoles(['super_admin']), (req, res) => {
  const didDelete = db.deleteLead(req.params.id);
  if (!didDelete) return res.status(404).json({ error: 'Lead not found.' });

  db.logAudit((req as any).adminUser, 'lead_deleted', `Deleted lead record key: ${req.params.id}`, req.ip || 'unknown');
  res.json({ success: true, message: 'Lead successfully deleted.' });
});

// Core Content Management System CRUD
app.get('/api/admin/content', adminGuard, (req, res) => {
  const type = req.query.type as any;
  res.json(db.getContent(type));
});

app.post('/api/admin/content', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { type, title, slug, excerpt, body, structured_sections, meta_title, meta_description, sort_order, is_published } = req.body;

  if (!type || !title) {
    return res.status(400).json({ error: 'Validation error: Entity Type and Title are required.' });
  }

  const existing = db.getContentBySlug(type, slug);
  if (existing) {
    return res.status(400).json({ error: `Validation error: Slugs must be unique. Slug "${slug}" is already in use by another "${type}" record.` });
  }

  const newEntity = db.createContent({
    type,
    title,
    slug,
    excerpt: excerpt || '',
    body: body || '',
    structured_sections: structured_sections || {},
    meta_title: meta_title || '',
    meta_description: meta_description || '',
    sort_order: Number(sort_order || 0),
    is_published: is_published !== false
  });

  db.logAudit((req as any).adminUser, 'cms_content_created', `Added page block: ${title}`, req.ip || 'unknown');
  res.status(201).json(newEntity);
});

app.put('/api/admin/content/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const targetId = req.params.id;
  const existing = db.getContentById(targetId);
  if (!existing) return res.status(404).json({ error: 'Content block not found.' });

  const { title, slug, excerpt, body, structured_sections, meta_title, meta_description, sort_order, is_published } = req.body;

  if (slug && slug !== existing.slug) {
    const dupe = db.getContentBySlug(existing.type, slug);
    if (dupe && dupe.id !== targetId) {
      return res.status(400).json({ error: `Validation error: Slug "${slug}" is already registered on another item.` });
    }
  }

  const updated = db.updateContent(targetId, {
    title,
    slug,
    excerpt,
    body,
    structured_sections,
    meta_title,
    meta_description,
    sort_order: sort_order !== undefined ? Number(sort_order) : undefined,
    is_published
  });

  db.logAudit((req as any).adminUser, 'cms_content_updated', `Modified page block: ${existing.title}`, req.ip || 'unknown');
  res.json(updated);
});

app.delete('/api/admin/content/:id', adminGuard, requireRoles(['super_admin']), (req, res) => {
  const didDelete = db.deleteContent(req.params.id);
  if (!didDelete) return res.status(404).json({ error: 'Content item not found.' });

  db.logAudit((req as any).adminUser, 'cms_content_deleted', `Deleted CMS block ID: ${req.params.id}`, req.ip || 'unknown');
  res.json({ success: true, message: 'Content piece deleted.' });
});

// SEO override mappings
app.post('/api/admin/seo', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { page_route, meta_title, meta_description, open_graph_image, additional_tags } = req.body;
  if (!page_route) return res.status(400).json({ error: 'Route endpoint identifier is required.' });

  const saved = db.saveSeoSetting(page_route, {
    meta_title: meta_title || '',
    meta_description: meta_description || '',
    open_graph_image: open_graph_image || '',
    additional_tags: additional_tags || ''
  });

  db.logAudit((req as any).adminUser, 'seo_configurations_edited', `Updated SEO tags for route: ${page_route}`, req.ip || 'unknown');
  res.json(saved);
});

app.get('/api/admin/seo', adminGuard, (req, res) => {
  res.json(db.getSeoSettings());
});

// Media Asset Pointer
app.get('/api/admin/media', adminGuard, (req, res) => {
  res.json(db.getMedia());
});

app.post('/api/admin/media', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { originalName, mimeType, altText, fileBase64 } = req.body;
  if (!originalName || !mimeType || !fileBase64) {
    return res.status(400).json({ error: 'Validation failed: Image name, mime type, and file payload string are required.' });
  }

  try {
    const fileExt = path.extname(originalName) || `.${mimeType.split('/')[1] || 'png'}`;
    const cleanBasename = path.basename(originalName, fileExt).replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    const uniqueFilename = `${cleanBasename}-${Date.now()}${fileExt}`;
    const destinationPath = path.join(UPLOADS_DIR, uniqueFilename);

    const fileBuffer = Buffer.from(fileBase64, 'base64');
    fs.writeFileSync(destinationPath, fileBuffer);

    const mediaObj = db.addMedia(uniqueFilename, originalName, mimeType, fileBuffer.length, altText || originalName);
    db.logAudit((req as any).adminUser, 'media_file_uploaded', `Uploaded media document asset: ${uniqueFilename}`, req.ip || 'unknown');

    res.status(201).json(mediaObj);
  } catch (err) {
    console.error('Failed to parse upload stream base64 asset:', err);
    res.status(500).json({ error: 'File processor crash. Could not persist asset to system disk.' });
  }
});

app.delete('/api/admin/media/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const didDelete = db.deleteMedia(req.params.id);
  if (!didDelete) return res.status(404).json({ error: 'Media object pointer not found.' });

  db.logAudit((req as any).adminUser, 'media_file_deleted', `Deleted media asset ID: ${req.params.id}`, req.ip || 'unknown');
  res.json({ success: true, message: 'Image successfully cleared from system disk.' });
});

// ==========================================
// PHASE 3 CRITICAL TEAM MANAGEMENT ENDPOINTS
// ==========================================

// Clients CRUD Control Panel
app.get('/api/admin/clients', adminGuard, (req, res) => {
  res.json(db.getClients());
});

app.post('/api/admin/clients', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { name, industry, budget, leadId } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required to instantiate enterprise client account.' });

  const client = db.createClient({ name, industry: industry || 'Other', budget: budget || 'Undisclosed', leadId });
  db.logAudit((req as any).adminUser, 'client_created_direct', `Created client record ${name}`, req.ip || 'unknown');

  res.status(201).json(client);
});

app.put('/api/admin/clients/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const client = db.updateClient(req.params.id, req.body);
  if (!client) return res.status(404).json({ error: 'Client not resolved.' });

  db.logAudit((req as any).adminUser, 'client_edited', `Updated client entity: ${client.name}`, req.ip || 'unknown');
  res.json(client);
});

app.delete('/api/admin/clients/:id', adminGuard, requireRoles(['super_admin']), (req, res) => {
  const ok = db.deleteClient(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Client record not found.' });

  db.logAudit((req as any).adminUser, 'client_deleted', `Deleted client entity: ${req.params.id}`, req.ip || 'unknown');
  res.json({ success: true });
});

// Client Users Operations
app.get('/api/admin/client-users', adminGuard, (req, res) => {
  res.json(db.getClientUsers().map(cu => ({ id: cu.id, clientId: cu.clientId, username: cu.username, role: cu.role, created_at: cu.created_at })));
});

app.post('/api/admin/client-users', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { clientId, username, password, role } = req.body;
  if (!clientId || !username || !password) return res.status(400).json({ error: 'Missing account requirements.' });

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');

  const cu = db.createClientUser({
    id: 'cu-' + crypto.randomUUID(),
    clientId,
    username: String(username).toLowerCase().trim(),
    passwordHash: `${salt}:${hash}`,
    role: role || 'client_viewer',
    created_at: new Date().toISOString()
  });

  db.logAudit((req as any).adminUser, 'client_portal_user_invited', `Provisioned portal user ${username} for client ID: ${clientId}`, req.ip || 'unknown');
  res.status(201).json({ id: cu.id, clientId: cu.clientId, username: cu.username, role: cu.role });
});

// Projects Management & Deliverables
app.get('/api/admin/projects', adminGuard, (req, res) => {
  res.json(db.getProjects());
});

app.post('/api/admin/projects', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { clientId, name, status, description } = req.body;
  if (!clientId || !name) return res.status(400).json({ error: 'Client entity and dynamic Project name required.' });

  const p = db.createProject({ clientId, name, status: status || 'active', description: description || '' });
  db.logAudit((req as any).adminUser, 'project_created', `Added active campaign engagement "${name}"`, req.ip || 'unknown');

  res.status(201).json(p);
});

app.put('/api/admin/projects/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const proj = db.updateProject(req.params.id, req.body);
  if (!proj) return res.status(404).json({ error: 'Project not found.' });

  db.logAudit((req as any).adminUser, 'project_status_changed', `Updated engagement details for project ID: ${proj.id}`, req.ip || 'unknown');
  res.json(proj);
});

// Deliverables operations
app.get('/api/admin/deliverables', adminGuard, (req, res) => {
  res.json(db.getDeliverables());
});

app.post('/api/admin/deliverables', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { projectId, title, status, dueDate, fileUrl } = req.body;
  if (!projectId || !title || !dueDate) return res.status(400).json({ error: 'Missing deliverables schedule targets.' });

  const d = db.createDeliverable({ projectId, title, status: status || 'pending', dueDate, fileUrl });
  res.status(201).json(d);
});

app.put('/api/admin/deliverables/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const d = db.updateDeliverable(req.params.id, req.body);
  if (!d) return res.status(404).json({ error: 'Deliverable not resolved.' });
  res.json(d);
});

// Performance KPIs Dashboard and Metrics SNAPSHOTS
app.get('/api/admin/campaign-metrics', adminGuard, (req, res) => {
  res.json(db.getCampaignMetrics());
});

app.post('/api/admin/campaign-metrics', adminGuard, requireRoles(['super_admin', 'manager', 'analyst']), (req, res) => {
  const { clientId, channel, date, spend, leads, qualifiedLeads, revenue, clicks, impressions, notes } = req.body;
  if (!clientId || !channel || !date) return res.status(400).json({ error: 'Client, tracking channel and metric snapshot date required.' });

  const m = db.createCampaignMetric({
    clientId,
    channel,
    date,
    spend: Number(spend || 0),
    leads: Number(leads || 0),
    qualifiedLeads: Number(qualifiedLeads || 0),
    revenue: Number(revenue || 0),
    clicks: Number(clicks || 0),
    impressions: Number(impressions || 0),
    notes: notes || ''
  });

  db.logAudit((req as any).adminUser, 'metrics_snapshot_logged', `Logged telemetry point: Channel '${channel}' on ${date}`, req.ip || 'unknown');
  res.status(201).json(m);
});

app.delete('/api/admin/campaign-metrics/:id', adminGuard, requireRoles(['super_admin', 'manager', 'analyst']), (req, res) => {
  const indexDeleted = db.deleteCampaignMetric(req.params.id);
  if (!indexDeleted) return res.status(404).json({ error: 'Metric snapshot not recovered.' });
  res.json({ success: true });
});

// Deliver Monthly Review Reports
app.get('/api/admin/reports', adminGuard, (req, res) => {
  res.json(db.getReports());
});

app.post('/api/admin/reports', adminGuard, requireRoles(['super_admin', 'manager', 'analyst']), (req, res) => {
  const { clientId, title, month, leads, qualified, bookedCalls, conversionRate, cpl, roas, spend, revenue, summary, internalNotes, isPublished } = req.body;
  if (!clientId || !title || !month) return res.status(400).json({ error: 'Missing client mapping, report title or reporting Month.' });

  const r = db.createReport({
    clientId,
    title,
    month,
    leads: Number(leads || 0),
    qualified: Number(qualified || 0),
    bookedCalls: Number(bookedCalls || 0),
    conversionRate: Number(conversionRate || 0),
    cpl: Number(cpl || 0),
    roas: Number(roas || 0),
    spend: Number(spend || 0),
    revenue: Number(revenue || 0),
    summary: summary || '',
    internalNotes: internalNotes || '',
    isPublished: isPublished === true
  });

  res.status(201).json(r);
});

app.put('/api/admin/reports/:id', adminGuard, requireRoles(['super_admin', 'manager', 'analyst']), (req, res) => {
  const r = db.updateReport(req.params.id, req.body);
  if (!r) return res.status(404).json({ error: 'Report entry not found.' });
  res.json(r);
});

// Billing Status (Invoices Overview summary)
app.get('/api/admin/invoices', adminGuard, (req, res) => {
  res.json(db.getInvoices());
});

app.post('/api/admin/invoices', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { clientId, invoiceNumber, amount, dueDate, status } = req.body;
  if (!clientId || !invoiceNumber || !amount) return res.status(400).json({ error: 'Billing details omitted.' });

  const inv = db.createInvoice({ clientId, invoiceNumber, amount: Number(amount), dueDate: dueDate || new Date().toISOString(), status: status || 'unpaid' });
  res.status(201).json(inv);
});

app.put('/api/admin/invoices/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const inv = db.updateInvoice(req.params.id, req.body);
  if (!inv) return res.status(404).json({ error: 'Invoice not found.' });
  res.json(inv);
});

// Tasks Assignment Hub
app.get('/api/admin/tasks', adminGuard, (req, res) => {
  res.json(db.getTasks());
});

app.post('/api/admin/tasks', adminGuard, requireRoles(['super_admin', 'manager', 'sales', 'analyst']), (req, res) => {
  const { leadId, clientId, projectId, title, description, dueDate, status, assignee, priority } = req.body;
  if (!title || !dueDate) return res.status(400).json({ error: 'Task Title and Due Date elements are requested.' });

  const task = db.createTask({
    leadId,
    clientId,
    projectId,
    title,
    description: description || '',
    dueDate,
    status: status || 'pending',
    assignee: assignee || 'unassigned',
    priority: priority || 'medium'
  });

  res.status(201).json(task);
});

app.put('/api/admin/tasks/:id', adminGuard, requireRoles(['super_admin', 'manager', 'sales', 'analyst']), (req, res) => {
  const task = db.updateTask(req.params.id, req.body);
  if (!task) return res.status(404).json({ error: 'Task profile not verified.' });
  res.json(task);
});

app.delete('/api/admin/tasks/:id', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const ok = db.deleteTask(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Task not found.' });
  res.json({ success: true });
});

// System Announcements Board
app.get('/api/admin/announcements', adminGuard, (req, res) => {
  res.json(db.getAnnouncements());
});

app.post('/api/admin/announcements', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { clientId, title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Announcements require header title and content block.' });

  const ann = db.createAnnouncement({ clientId: clientId || 'all', title, content });
  res.status(201).json(ann);
});

// Unified CRM/Integrations settings configurations
app.get('/api/admin/integration-settings', adminGuard, (req, res) => {
  res.json(db.getIntegrationSettings());
});

app.put('/api/admin/integration-settings', adminGuard, requireRoles(['super_admin']), (req, res) => {
  const updated = db.updateIntegrationSettings(req.body);
  db.logAudit((req as any).adminUser, 'update_integrations', 'Updated outbound webhooks and provider preferences', req.ip || 'unknown');
  res.json(updated);
});

app.get('/api/admin/webhook-logs', adminGuard, (req, res) => {
  res.json(db.getWebhookLogs());
});

app.get('/api/admin/activity-logs', adminGuard, (req, res) => {
  res.json(db.getActivityLogs());
});

app.get('/api/admin/audit-logs', adminGuard, requireRoles(['super_admin']), (req, res) => {
  res.json(db.getAuditLogs());
});

// Notifications
app.get('/api/admin/notifications', adminGuard, (req, res) => {
  const username = (req as any).adminUser;
  const userNotifs = db.getNotifications().filter(n => n.userId === username);
  res.json(userNotifs);
});

app.put('/api/admin/notifications/:id/read', adminGuard, (req, res) => {
  const ok = db.markNotificationRead(req.params.id);
  res.json({ success: ok });
});

// ==========================================
// CSV IMPORT & EXPORT TOOLS
// ==========================================

// Export Leads
app.get('/api/admin/export/leads', adminGuard, requireRoles(['super_admin', 'manager', 'sales']), (req, res) => {
  const leads = db.getLeads();
  let headers = ['ID', 'Name', 'Email', 'Company', 'Website', 'Industry', 'Budget', 'Status', 'Score', 'Deal Value', 'Owner', 'Source', 'Created At'];
  let rows = leads.map(l => [
    l.id,
    `"${l.name.replace(/"/g, '""')}"`,
    l.email,
    `"${l.company.replace(/"/g, '""')}"`,
    l.website,
    `"${l.industry.replace(/"/g, '""')}"`,
    `"${l.budget}"`,
    l.status,
    l.leadScore,
    l.dealValue,
    l.owner,
    `"${l.source}"`,
    l.created_at
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=leads_export.csv');
  res.status(200).send(csvContent);
});

// Export Clients
app.get('/api/admin/export/clients', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const clients = db.getClients();
  let headers = ['ID', 'Name', 'Industry', 'Budget', 'Created At'];
  let rows = clients.map(c => [
    c.id,
    `"${c.name.replace(/"/g, '""')}"`,
    `"${c.industry.replace(/"/g, '""')}"`,
    `"${c.budget}"`,
    c.created_at
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=clients_export.csv');
  res.status(200).send(csvContent);
});

// Import Legacy Leads via CSV
app.post('/api/admin/import/leads', adminGuard, requireRoles(['super_admin', 'manager']), (req, res) => {
  const { csvText } = req.body;
  if (!csvText || !csvText.trim()) {
    return res.status(400).json({ error: 'Import failed: Empty CSV file body.' });
  }

  try {
    const lines = csvText.split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
    if (lines.length < 2) {
      return res.status(400).json({ error: 'Import error: CSV does not contain records besides potential header lines.' });
    }

    // Skip the first header line, split values safely regarding quotes if possible or directly
    let parsedCount = 0;
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      // Basic CSV splitter that respects quoted strings!
      const values: string[] = [];
      let currentVal = '';
      let insideQuote = false;
      for (let charIdx = 0; charIdx < line.length; charIdx++) {
        const char = line[charIdx];
        if (char === '"') {
          insideQuote = !insideQuote;
        } else if (char === ',' && !insideQuote) {
          values.push(currentVal.trim());
          currentVal = '';
        } else {
          currentVal += char;
        }
      }
      values.push(currentVal.trim());

      // Map values
      const name = values[0] || '';
      const email = values[1] || '';
      const company = values[2] || '';
      const phone = values[3] || '';
      const website = values[4] || '';
      const industry = values[5] || 'Other';
      const budget = values[6] || '$10,000 /mo';
      const message = values[7] || 'Imported via legacy spreadsheet loader.';

      if (name && email && company) {
        db.addLead({
          name,
          email: email.toLowerCase().trim(),
          phone,
          company,
          website,
          country: 'Pakistan',
          industry,
          budget,
          services_needed: [],
          goals: 'Migration source upload.',
          current_marketing: 'Legacy data model',
          timeline: 'None mapped',
          message,
          source: 'Bulk CSV Migration Tools'
        });
        parsedCount++;
      }
    }

    db.logAudit((req as any).adminUser, 'leads_bulk_imported', `Successfully uploaded ${parsedCount} legacy leads from CSV sheet.`, req.ip || 'unknown');
    db.logActivity('leads.bulk_imported', `Batch operations system parsed and active-routed ${parsedCount} legacy leads.`);
    
    res.json({ success: true, message: `Successfully matched and active-routed ${parsedCount} lead entries from legacy records.` });
  } catch (error: any) {
    res.status(400).json({ error: `Parsing Failure: Legacy CSV parser crashed. Details: ${error.message || 'Malformed schema.'}` });
  }
});

// ==========================================
// STATIC ASSET AND SPA INGRESS FALLBACK
// ==========================================

// Serve static compiled assets
app.use(express.static(path.join(process.cwd(), 'dist')));

// Serve custom uploaded assets instantly
app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

// Serve Vite dynamic assets during dev, otherwise return static template block
async function bootServer() {
  if (process.env.NODE_ENV !== 'production') {
    const viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });

    app.use(viteInstance.middlewares);
    console.log('⚡ Connected Vite Development Assets Middleware');
  } else {
    app.get('*', (req, res) => {
      res.sendFile(path.join(process.cwd(), 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Dedicated Production Service booting on: http://0.0.0.0:${PORT}`);
  });
}

bootServer();
