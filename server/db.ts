import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { SERVICES_DATA, INDUSTRIES_DATA, CASE_STUDIES_DATA, INSIGHTS_DATA } from '../src/data';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Interface structures
export interface DBAdmin {
  id: string;
  username: string;
  passwordHash: string;
  role: 'super_admin' | 'manager' | 'analyst' | 'sales';
  createdAt: string;
  updatedAt: string;
}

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
  status: 'new' | 'qualified' | 'discovery_booked' | 'proposal_sent' | 'won' | 'lost' | 'nurture';
  source: string;
  created_at: string;
  // CRM operations extensions
  leadScore: number;
  priority: 'low' | 'medium' | 'high';
  dealValue: number;
  owner: string; // assigned admin username
  lastActivityAt: string;
  nextFollowUp?: string;
  notes: { id: string; content: string; createdBy: string; createdAt: string; }[];
  activities: { id: string; type: 'call' | 'email' | 'note' | 'task'; content: string; date: string; partner?: string; }[];
}

export interface DBClient {
  id: string;
  name: string;
  leadId?: string;
  industry: string;
  budget: string;
  created_at: string;
}

export interface DBClientUser {
  id: string;
  clientId: string;
  username: string; // login email / username
  passwordHash: string;
  role: 'client_admin' | 'client_viewer';
  created_at: string;
}

export interface DBProject {
  id: string;
  clientId: string;
  name: string;
  status: 'active' | 'completed' | 'on_hold';
  description: string;
  created_at: string;
}

export interface DBDeliverable {
  id: string;
  projectId: string;
  title: string;
  status: 'pending' | 'in_progress' | 'delivered' | 'approved';
  dueDate: string;
  fileUrl?: string;
  created_at: string;
}

export interface DBReport {
  id: string;
  clientId: string;
  title: string;
  month: string; // e.g. "May 2026"
  leads: number;
  qualified: number;
  bookedCalls: number;
  conversionRate: number;
  cpl: number;
  roas: number;
  spend: number;
  revenue: number;
  summary: string;
  internalNotes: string;
  isPublished: boolean;
  created_at: string;
}

export interface DBInvoice {
  id: string;
  clientId: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
  created_at: string;
}

export interface DBAnnouncement {
  id: string;
  clientId: string; // 'all' or specific clientId
  title: string;
  content: string;
  created_at: string;
}

export interface DBCampaignMetric {
  id: string;
  clientId: string;
  channel: 'google' | 'meta' | 'linkedin' | 'tiktok' | 'organic' | 'other';
  date: string; // YYYY-MM-DD
  spend: number;
  leads: number;
  qualifiedLeads: number;
  revenue: number;
  clicks: number;
  impressions: number;
  notes?: string;
}

export interface DBWebhookLog {
  id: string;
  event: string;
  payload: string;
  status: 'success' | 'failed';
  response: string;
  created_at: string;
}

export interface DBTask {
  id: string;
  leadId?: string;
  clientId?: string;
  projectId?: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed';
  assignee: string; // admin username or 'unassigned'
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

export interface DBActivityLog {
  id: string;
  type: string;
  description: string;
  created_at: string;
}

export interface DBAuditLog {
  id: string;
  username: string;
  action: string;
  details: string;
  ip: string;
  created_at: string;
}

export interface DBNotification {
  id: string;
  userId: string; // username or clientUserId
  title: string;
  content: string;
  read: boolean;
  created_at: string;
}

export interface DBIntegrationSettings {
  webhookUrl: string;
  crmSyncEnabled: boolean;
  emailProviderApiKey: string;
  analyticsSyncId: string;
  adPlatforms: {
    google: boolean;
    meta: boolean;
    linkedin: boolean;
    tiktok: boolean;
  };
}

export interface DBContentEntity {
  id: string;
  type: 'pages' | 'services' | 'industries' | 'case_studies' | 'testimonials' | 'insights';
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

export interface DBSeoSetting {
  id: string;
  page_route: string;
  meta_title: string;
  meta_description: string;
  open_graph_image: string;
  additional_tags: string;
  updated_at: string;
}

export interface DBMediaAsset {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  altText: string;
  created_at: string;
}

export interface DBSchema {
  admins: DBAdmin[];
  leads: DBLead[];
  content: DBContentEntity[];
  seoSettings: DBSeoSetting[];
  media: DBMediaAsset[];
  // Phase 3 Entities
  clients: DBClient[];
  clientUsers: DBClientUser[];
  projects: DBProject[];
  deliverables: DBDeliverable[];
  reports: DBReport[];
  invoices: DBInvoice[];
  announcements: DBAnnouncement[];
  campaignMetrics: DBCampaignMetric[];
  webhookLogs: DBWebhookLog[];
  tasks: DBTask[];
  activityLogs: DBActivityLog[];
  auditLogs: DBAuditLog[];
  notifications: DBNotification[];
  integrationSettings: DBIntegrationSettings;
}

class MicroDB {
  private data: DBSchema = {
    admins: [],
    leads: [],
    content: [],
    seoSettings: [],
    media: [],
    clients: [],
    clientUsers: [],
    projects: [],
    deliverables: [],
    reports: [],
    invoices: [],
    announcements: [],
    campaignMetrics: [],
    webhookLogs: [],
    tasks: [],
    activityLogs: [],
    auditLogs: [],
    notifications: [],
    integrationSettings: {
      webhookUrl: '',
      crmSyncEnabled: false,
      emailProviderApiKey: '',
      analyticsSyncId: '',
      adPlatforms: {
        google: false,
        meta: false,
        linkedin: false,
        tiktok: false
      }
    }
  };

  constructor() {
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DB_DIR)) {
        fs.mkdirSync(DB_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf8');
        this.data = JSON.parse(fileContent);
        // Fallbacks for backwards compatibility
        this.data.admins = this.data.admins || [];
        this.data.leads = this.data.leads || [];
        this.data.content = this.data.content || [];
        this.data.seoSettings = this.data.seoSettings || [];
        this.data.media = this.data.media || [];
        this.data.clients = this.data.clients || [];
        this.data.clientUsers = this.data.clientUsers || [];
        this.data.projects = this.data.projects || [];
        this.data.deliverables = this.data.deliverables || [];
        this.data.reports = this.data.reports || [];
        this.data.invoices = this.data.invoices || [];
        this.data.announcements = this.data.announcements || [];
        this.data.campaignMetrics = this.data.campaignMetrics || [];
        this.data.webhookLogs = this.data.webhookLogs || [];
        this.data.tasks = this.data.tasks || [];
        this.data.activityLogs = this.data.activityLogs || [];
        this.data.auditLogs = this.data.auditLogs || [];
        this.data.notifications = this.data.notifications || [];
        this.data.integrationSettings = this.data.integrationSettings || {
          webhookUrl: '',
          crmSyncEnabled: false,
          emailProviderApiKey: '',
          analyticsSyncId: '',
          adPlatforms: { google: false, meta: false, linkedin: false, tiktok: false }
        };

        // Standardize older leads with new properties
        this.data.leads.forEach(l => {
          if (!l.leadScore) l.leadScore = l.status === 'qualified' ? 85 : 40;
          if (!l.priority) l.priority = 'medium';
          if (!l.dealValue) l.dealValue = l.budget.includes('50,000') ? 45000 : 15000;
          if (!l.owner) l.owner = 'admin';
          if (!l.lastActivityAt) l.lastActivityAt = l.created_at;
          if (!l.notes) l.notes = [];
          if (!l.activities) l.activities = [];
        });

        // Ensure roles exist on existing admins
        this.data.admins.forEach(a => {
          if (!a.role) a.role = 'super_admin';
        });

      } else {
        this.seedInitialData();
        this.save();
      }
    } catch (err) {
      console.error('Failed to initialize database, resetting memory store', err);
      this.seedInitialData();
    }
  }

  private seedInitialData() {
    console.log('Seeding initial database with Phase 1 components and Phase 3 demo structures...');

    // Seed SEO Settings
    this.data.seoSettings = [
      {
        id: 'seo-global',
        page_route: 'global',
        meta_title: 'The Mark Labs | Premium Growth Systems Partner',
        meta_description: 'We build scalable, custom-engineered lead acquisition systems and interactive checkout funnels for companies in the US, UK, and Canada. No marketing fluff. Just data-proven margins.',
        open_graph_image: '/images/og-share.jpg',
        additional_tags: '<meta name="keywords" content="Growth Agency, Lead Systems, Funnel Development, PPC Optimization, High-Intent Conversion, The Mark Labs">',
        updated_at: new Date().toISOString()
      },
      {
        id: 'seo-home',
        page_route: 'home',
        meta_title: 'The Mark Labs | Scale with a System Built to Convert',
        meta_description: 'Capture hyper-qualified intent and convert traffic into enterprise value. Leverage our custom-engineered growth mechanics.',
        open_graph_image: '/images/og-home.jpg',
        additional_tags: '',
        updated_at: new Date().toISOString()
      }
    ];

    // Seed Services
    SERVICES_DATA.forEach((s, index) => {
      this.data.content.push({
        id: s.id,
        type: 'services',
        title: s.title,
        slug: s.id,
        excerpt: s.shortDesc,
        body: s.heroStatement,
        structured_sections: {
          growthGap: s.growthGap,
          ourSystem: s.ourSystem,
          methodology: s.methodology,
          metrics: s.metrics,
          deliverables: s.deliverables,
          diagnosticSteps: s.diagnosticSteps
        },
        meta_title: `${s.title} | The Mark Labs`,
        meta_description: s.shortDesc,
        sort_order: index * 10,
        is_published: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    });

    // Seed Industries
    INDUSTRIES_DATA.forEach((ind, index) => {
      this.data.content.push({
        id: ind.id,
        type: 'industries',
        title: ind.title,
        slug: ind.id,
        excerpt: ind.shortDesc,
        body: ind.opportunityStatement,
        structured_sections: {
          marketPain: ind.marketPain,
          systemSolution: ind.systemSolution,
          keyStrategies: ind.keyStrategies,
          metrics: ind.metrics,
          caseStudyRefId: ind.caseStudyRefId
        },
        meta_title: `${ind.title} Growth Systems | The Mark Labs`,
        meta_description: ind.shortDesc,
        sort_order: index * 10,
        is_published: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    });

    // Seed Case Studies
    CASE_STUDIES_DATA.forEach((c, index) => {
      this.data.content.push({
        id: c.id,
        type: 'case_studies',
        title: c.title,
        slug: c.id,
        excerpt: c.context.substring(0, 160) + '...',
        body: c.context,
        structured_sections: {
          clientName: c.clientName,
          industry: c.industry,
          scope: c.scope,
          metrics: c.metrics,
          growthGaps: c.growthGaps,
          strategyImplemented: c.strategyImplemented,
          funnelChanges: c.funnelChanges,
          outcomes: c.outcomes
        },
        meta_title: `${c.clientName} Case Study: Dynamic Growth | The Mark Labs`,
        meta_description: c.title,
        sort_order: index * 10,
        is_published: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    });

    // Seed Insights
    INSIGHTS_DATA.forEach((ins, index) => {
      this.data.content.push({
        id: ins.id,
        type: 'insights',
        title: ins.title,
        slug: ins.id,
        excerpt: ins.summary,
        body: ins.contentMarkdown,
        structured_sections: {
          category: ins.category,
          readTime: ins.readTime,
          publishedAt: ins.publishedAt,
          author: ins.author
        },
        meta_title: `${ins.title} | Market Insights`,
        meta_description: ins.summary,
        sort_order: index * 10,
        is_published: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    });

    // Seed testimonial
    this.data.content.push({
      id: 'testimonial-1',
      type: 'testimonials',
      title: 'Dr. Marcus Vance, Founder of Sovereign Health Group',
      slug: 'marcus-vance-testimonial',
      excerpt: 'Sovereign Health Group testimonial',
      body: 'The Mark Labs completely re-engineered our client acquisition pipeline. Within three months, our elective consult volume doubled, while our spend remained highly efficient. They are not a standard agency; they build true scalable growth systems.',
      structured_sections: {
        role: 'Founder & Medical Director',
        company: 'Sovereign Health Group',
        rating: 5,
        metricAttributed: '+112% Elective Increase'
      },
      meta_title: '',
      meta_description: '',
      sort_order: 0,
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });

    // Seed direct demo leads with valid fields
    this.data.leads = [
      {
        id: 'lead-demo-1',
        name: 'Kamran Siddiqui',
        email: 'kamran@royalhospital.pk',
        phone: '+92 300 1234567',
        company: 'Karachi Cardiac Care Group',
        website: 'www.karachicardiocare.com.pk',
        country: 'Pakistan',
        industry: 'Healthcare & Specialty Groups',
        budget: '$10,000 - $25,000 /mo',
        services_needed: ['google-ppc', 'lead-generation-funnels'],
        goals: 'Reduce patient acquisition cost for elective operations & private consults.',
        current_marketing: 'Simple local Facebook boosts and small print spending.',
        timeline: '1 - 2 Weeks',
        message: 'Assalamu Alaikum, we saw your sovereign health deep dive and want to build a similar qualified patient booking flow for our clinics in Karachi.',
        status: 'qualified',
        source: 'Google Search Referral',
        created_at: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
        leadScore: 85,
        priority: 'high',
        dealValue: 18000,
        owner: 'admin',
        lastActivityAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
        notes: [
          { id: 'note-1', content: 'Met with Director over audio. Highly interested in patient flow dashboard system.', createdBy: 'admin', createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString() }
        ],
        activities: [
          { id: 'act-1', type: 'call', content: 'Discovery call held regarding booking friction.', date: new Date(Date.now() - 12 * 3600 * 1000).toISOString() }
        ]
      },
      {
        id: 'lead-demo-2',
        name: 'Alexander Sterling',
        email: 'alex@sterlingapparel.net',
        phone: '+1 (415) 888-2931',
        company: 'Sterling Activewear',
        website: 'www.sterlingactive.net',
        country: 'United States',
        industry: 'Fitness & Premium Apparel Brands',
        budget: '$25,000 - $50,000 /mo',
        services_needed: ['meta-ads', 'landing-page-optimization'],
        goals: 'Improve Meta ads ROAS from 1.7x to 4x and build high-conversion catalog templates.',
        current_marketing: 'Standard Shopify setup and external agency running overlapping ad sets.',
        timeline: 'Immediate Launch',
        message: 'We are bottlenecked by high checkout drops and rising CPMs. Need an elite team to build a custom React store and high-velocity creative testing pipeline.',
        status: 'new',
        source: 'Case Study Discovery',
        created_at: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
        leadScore: 92,
        priority: 'high',
        dealValue: 35000,
        owner: 'admin',
        lastActivityAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
        notes: [],
        activities: []
      }
    ];

    // Seed Demo Client & Portal Configuration
    const demoClientId = 'client-shah-foods';
    this.data.clients = [
      {
        id: demoClientId,
        name: 'Shah Foods Private Ltd.',
        leadId: 'lead-legacy-seed',
        industry: 'Restaurant & Fast Food Owner',
        budget: '$15,000 - $30,000 /mo',
        created_at: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString()
      }
    ];

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync('clientpass123', salt, 1000, 64, 'sha512').toString('hex');
    this.data.clientUsers = [
      {
        id: 'cu-shah',
        clientId: demoClientId,
        username: 'owner@shahfoods.pk',
        passwordHash: `${salt}:${hash}`,
        role: 'client_admin',
        created_at: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString()
      }
    ];

    this.data.projects = [
      {
        id: 'proj-1',
        clientId: demoClientId,
        name: 'Karachi Delivery Growth Loop',
        status: 'active',
        description: 'Complete pipeline redesign targeting high-budget fast food deliveries in DHA, Clifton and KDA.',
        created_at: new Date(Date.now() - 25 * 24 * 3600 * 1000).toISOString()
      }
    ];

    this.data.deliverables = [
      {
        id: 'deliv-1',
        projectId: 'proj-1',
        title: 'High-Intent Interactive Menu Configurator',
        status: 'approved',
        dueDate: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
        fileUrl: '/uploads/menu-proto.pdf',
        created_at: new Date(Date.now() - 20 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 'deliv-2',
        projectId: 'proj-1',
        title: 'DHA Karachi Targeted Local Search Optimization',
        status: 'in_progress',
        dueDate: new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString(),
        fileUrl: '',
        created_at: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString()
      }
    ];

    this.data.reports = [
      {
        id: 'rep-m1',
        clientId: demoClientId,
        title: 'Monthly Growth Operations Review - April 2026',
        month: 'April 2026',
        leads: 345,
        qualified: 198,
        bookedCalls: 45,
        conversionRate: 13.04,
        cpl: 4.5,
        roas: 4.8,
        spend: 4500,
        revenue: 21600,
        summary: 'Excellent progress. Delivery order value has peaked 25% higher inside focused postal codes with our custom order pipeline.',
        internalNotes: 'ROAS is strong but warning: PPC auction overlapping slightly with national aggregates. Need custom negative list.',
        isPublished: true,
        created_at: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString()
      }
    ];

    this.data.invoices = [
      {
        id: 'inv-1',
        clientId: demoClientId,
        invoiceNumber: 'TML-2026-0492',
        amount: 3500,
        dueDate: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
        status: 'paid',
        created_at: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 'inv-2',
        clientId: demoClientId,
        invoiceNumber: 'TML-2026-0511',
        amount: 3500,
        dueDate: new Date(Date.now() + 15 * 24 * 3600 * 1000).toISOString(),
        status: 'unpaid',
        created_at: new Date().toISOString()
      }
    ];

    this.data.announcements = [
      {
        id: 'ann-1',
        clientId: 'all',
        title: 'System Launch: Next-Gen CRM Engine Enabled',
        content: 'We have updated all client portal dashboards to show live performance telemetry. Please review your CRM and pipeline stats below.',
        created_at: new Date().toISOString()
      }
    ];

    // Seed performance metrics for charts (last 6 months)
    const channels: DBCampaignMetric['channel'][] = ['google', 'meta', 'organic', 'linkedin'];
    const pastMonths = [
      '2025-12-01',
      '2026-01-01',
      '2026-02-01',
      '2026-03-01',
      '2026-04-01',
      '2026-05-01'
    ];

    let metricIdCounter = 1;
    pastMonths.forEach((mDate, idx) => {
      channels.forEach(chan => {
        const factor = (idx + 1) * 1.1;
        const spend = chan === 'google' ? 800 * factor : chan === 'meta' ? 600 * factor : 0;
        const leads = chan === 'google' ? Math.round(50 * factor) : chan === 'meta' ? Math.round(45 * factor) : Math.round(15 * factor);
        const qualifiedLeads = Math.round(leads * 0.55);
        const revenue = qualifiedLeads * 350;

        this.data.campaignMetrics.push({
          id: `metric-s-${metricIdCounter++}`,
          clientId: demoClientId,
          channel: chan,
          date: mDate,
          spend,
          leads,
          qualifiedLeads,
          revenue,
          clicks: leads * 10,
          impressions: leads * 240,
          notes: `Optimized performance for channel: ${chan}`
        });
      });
    });

    this.data.tasks = [
      {
        id: 't-1',
        leadId: 'lead-demo-1',
        title: 'Confirm Booking Time with Kamran',
        description: 'Provide potential open spots for Thursday consult.',
        dueDate: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(), // overdue
        status: 'pending',
        assignee: 'admin',
        priority: 'high',
        created_at: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString()
      },
      {
        id: 't-2',
        clientId: demoClientId,
        title: 'Monthly Strategy Review Draft',
        description: 'Prepare report review summary inside client portal.',
        dueDate: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString(),
        status: 'pending',
        assignee: 'admin',
        priority: 'medium',
        created_at: new Date().toISOString()
      }
    ];

    this.data.activityLogs = [
      { id: 'al-1', type: 'lead.created', description: 'New premium strategy lead logged: Alexander Sterling (Sterling Activewear)', created_at: new Date().toISOString() },
      { id: 'al-2', type: 'system.boot', description: 'System setup enabled: Growth Layer Operational Framework.', created_at: new Date().toISOString() }
    ];

    this.data.auditLogs = [
      { id: 'au-1', username: 'system', action: 'database_seeding', details: 'Pre-loaded all default high-contrast metrics schemas & Karachi target credentials.', ip: '127.0.0.1', created_at: new Date().toISOString() }
    ];

    this.data.notifications = [];
  }

  private save() {
    try {
      const tempFile = DB_FILE + '.tmp';
      fs.writeFileSync(tempFile, JSON.stringify(this.data, null, 2), 'utf8');
      fs.renameSync(tempFile, DB_FILE);
    } catch (err) {
      console.error('Failed to save micro-db file atomic update', err);
    }
  }

  // --- Collection Queries ---

  // Admin Security
  getAdmins(): DBAdmin[] {
    return this.data.admins;
  }

  addAdmin(username: string, passwordPlain: string, role: DBAdmin['role'] = 'super_admin'): DBAdmin {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(passwordPlain, salt, 1000, 64, 'sha512').toString('hex');
    const dbHash = `${salt}:${hash}`;

    const newAdmin: DBAdmin = {
      id: 'admin-' + crypto.randomUUID(),
      username: username.toLowerCase().trim(),
      passwordHash: dbHash,
      role,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.data.admins.push(newAdmin);
    this.save();
    return newAdmin;
  }

  verifyAdminPassword(passwordPlain: string, dbHash: string): boolean {
    const parts = dbHash.split(':');
    if (parts.length !== 2) return false;
    const [salt, savedHash] = parts;
    const testHash = crypto.pbkdf2Sync(passwordPlain, salt, 1000, 64, 'sha512').toString('hex');
    return savedHash === testHash;
  }

  // Leads
  getLeads(): DBLead[] {
    return this.data.leads;
  }

  getLeadById(id: string): DBLead | undefined {
    return this.data.leads.find(l => l.id === id);
  }

  addLead(lead: Omit<DBLead, 'id' | 'status' | 'created_at' | 'leadScore' | 'priority' | 'dealValue' | 'owner' | 'lastActivityAt' | 'notes' | 'activities'>): DBLead {
    const newLead: DBLead = {
      ...lead,
      id: 'lead-' + crypto.randomUUID(),
      status: 'new',
      created_at: new Date().toISOString(),
      leadScore: 50,
      priority: 'medium',
      dealValue: lead.budget.includes('50,000') ? 45000 : 15000,
      owner: 'unassigned',
      lastActivityAt: new Date().toISOString(),
      notes: [],
      activities: [
        { id: 'auto-act-1', type: 'note', content: 'Lead system auto-captured lead from direct inbound form.', date: new Date().toISOString() }
      ]
    };
    this.data.leads.unshift(newLead);
    this.save();
    return newLead;
  }

  updateLeadStatus(id: string, status: DBLead['status']): DBLead | null {
    const lead = this.data.leads.find(l => l.id === id);
    if (!lead) return null;
    lead.status = status;
    lead.lastActivityAt = new Date().toISOString();
    
    // Auto convert to client if won
    if (status === 'won') {
      this.convertLeadToClient(id);
    }

    this.save();
    return lead;
  }

  updateLead(id: string, updates: Partial<DBLead>): DBLead | null {
    const lead = this.data.leads.find(l => l.id === id);
    if (!lead) return null;
    
    const wasWon = lead.status !== 'won' && updates.status === 'won';
    
    Object.assign(lead, updates);
    lead.lastActivityAt = new Date().toISOString();
    
    if (wasWon) {
      this.convertLeadToClient(id);
    }

    this.save();
    return lead;
  }

  deleteLead(id: string): boolean {
    const index = this.data.leads.findIndex(l => l.id === id);
    if (index === -1) return false;
    this.data.leads.splice(index, 1);
    this.save();
    return true;
  }

  // Content Entities
  getContent(type?: DBContentEntity['type']): DBContentEntity[] {
    let list = this.data.content;
    if (type) {
      list = list.filter(item => item.type === type);
    }
    return list.sort((a, b) => {
      if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }

  getContentById(id: string): DBContentEntity | undefined {
    return this.data.content.find(c => c.id === id);
  }

  getContentBySlug(type: DBContentEntity['type'], slug: string): DBContentEntity | undefined {
    return this.data.content.find(c => c.type === type && c.slug === slug);
  }

  createContent(entity: Omit<DBContentEntity, 'id' | 'created_at' | 'updated_at'>): DBContentEntity {
    const slug = entity.slug || entity.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newEntity: DBContentEntity = {
      ...entity,
      id: crypto.randomUUID(),
      slug,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    this.data.content.push(newEntity);
    this.save();
    return newEntity;
  }

  updateContent(id: string, updates: Partial<Omit<DBContentEntity, 'id' | 'created_at' | 'updated_at'>>): DBContentEntity | null {
    const index = this.data.content.findIndex(c => c.id === id);
    if (index === -1) return null;

    const existing = this.data.content[index];
    const updated: DBContentEntity = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    };

    this.data.content[index] = updated;
    this.save();
    return updated;
  }

  deleteContent(id: string): boolean {
    const index = this.data.content.findIndex(c => c.id === id);
    if (index === -1) return false;
    this.data.content.splice(index, 1);
    this.save();
    return true;
  }

  // SEO Settings
  getSeoSettings(): DBSeoSetting[] {
    return this.data.seoSettings;
  }

  getSeoByRoute(route: string): DBSeoSetting | undefined {
    return this.data.seoSettings.find(s => s.page_route === route);
  }

  saveSeoSetting(route: string, updates: Omit<DBSeoSetting, 'id' | 'page_route' | 'updated_at'>): DBSeoSetting {
    let setting = this.data.seoSettings.find(s => s.page_route === route);
    if (setting) {
      setting.meta_title = updates.meta_title;
      setting.meta_description = updates.meta_description;
      setting.open_graph_image = updates.open_graph_image;
      setting.additional_tags = updates.additional_tags;
      setting.updated_at = new Date().toISOString();
    } else {
      setting = {
        id: crypto.randomUUID(),
        page_route: route,
        ...updates,
        updated_at: new Date().toISOString()
      };
      this.data.seoSettings.push(setting);
    }
    this.save();
    return setting;
  }

  // Media
  getMedia(): DBMediaAsset[] {
    return this.data.media;
  }

  addMedia(filename: string, originalName: string, mimeType: string, size: number, altText: string): DBMediaAsset {
    const asset: DBMediaAsset = {
      id: crypto.randomUUID(),
      filename,
      originalName,
      url: `/uploads/${filename}`,
      mimeType,
      size,
      altText,
      created_at: new Date().toISOString()
    };
    this.data.media.unshift(asset);
    this.save();
    return asset;
  }

  deleteMedia(id: string): boolean {
    const index = this.data.media.findIndex(m => m.id === id);
    if (index === -1) return false;
    
    const asset = this.data.media[index];
    const filePath = path.join(process.cwd(), 'public', 'uploads', asset.filename);
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      console.error('Failed to delete physical media file:', filePath, err);
    }

    this.data.media.splice(index, 1);
    this.save();
    return true;
  }

  // ==========================================
  // PHASE 3 CRM AND OPERATIONAL FEATURES
  // ==========================================

  // Lead Conversion to Client
  convertLeadToClient(leadId: string): DBClient | null {
    const lead = this.data.leads.find(l => l.id === leadId);
    if (!lead) return null;

    // Check if client already exists for this lead
    let client = this.data.clients.find(c => c.leadId === leadId || c.name.toLowerCase() === lead.company.toLowerCase());
    
    if (!client) {
      client = {
        id: 'client-' + crypto.randomUUID(),
        name: lead.company,
        leadId: lead.id,
        industry: lead.industry,
        budget: lead.budget,
        created_at: new Date().toISOString()
      };
      this.data.clients.push(client);

      // Create initial Admin user for the Portal
      const tempPlainPassword = 'Welcome' + Math.floor(Math.random() * 900 + 100);
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = crypto.pbkdf2Sync(tempPlainPassword, salt, 1000, 64, 'sha512').toString('hex');

      const clientUser: DBClientUser = {
        id: 'cu-' + crypto.randomUUID(),
        clientId: client.id,
        username: lead.email,
        passwordHash: `${salt}:${hash}`,
        role: 'client_admin',
        created_at: new Date().toISOString()
      };
      
      this.data.clientUsers.push(clientUser);

      // Add a system announcement to Client
      this.data.announcements.push({
        id: 'ann-' + crypto.randomUUID(),
        clientId: client.id,
        title: 'Assalamu Alaikum and Welcome to The Mark Labs Portal!',
        content: `Your high-performance acquisition systems are initialized. Registered Portal administrator account: "${lead.email}" with temporary auth code: "${tempPlainPassword}". Use this code at client portal gateway to customize credentials immediately.`,
        created_at: new Date().toISOString()
      });

      // Create initial empty draft project
      this.data.projects.push({
        id: 'proj-' + crypto.randomUUID(),
        clientId: client.id,
        name: 'Initial Systems Onboarding',
        status: 'active',
        description: 'Systems diagnostics, mapping out qualified routing parameters.',
        created_at: new Date().toISOString()
      });

      // Create a task due in 24 hours
      this.data.tasks.push({
        id: 't-' + crypto.randomUUID(),
        clientId: client.id,
        title: 'Onboarding Call Setup & Funnel Integration Audit',
        description: `Perform complete technical audit on current systems for ${lead.company}. Contact person: ${lead.name} (${lead.phone}).`,
        dueDate: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
        status: 'pending',
        assignee: 'admin',
        priority: 'high',
        created_at: new Date().toISOString()
      });

      // Add activity log
      this.data.activityLogs.push({
        id: 'al-' + crypto.randomUUID(),
        type: 'client.created',
        description: `Successfully converted lead ${lead.name} from ${lead.company} to active sovereign business partner. Temporary credential dispatched.`,
        created_at: new Date().toISOString()
      });
    }

    this.save();
    return client;
  }

  // Clients & Users Operations
  getClients(): DBClient[] {
    return this.data.clients;
  }

  getClientById(id: string): DBClient | undefined {
    return this.data.clients.find(c => c.id === id);
  }

  createClient(c: Omit<DBClient, 'id' | 'created_at'>): DBClient {
    const client: DBClient = {
      ...c,
      id: 'client-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.clients.push(client);
    this.save();
    return client;
  }

  updateClient(id: string, updates: Partial<DBClient>): DBClient | null {
    const client = this.data.clients.find(c => c.id === id);
    if (!client) return null;
    Object.assign(client, updates);
    this.save();
    return client;
  }

  deleteClient(id: string): boolean {
    const index = this.data.clients.findIndex(c => c.id === id);
    if (index === -1) return false;
    this.data.clients.splice(index, 1);
    this.data.clientUsers = this.data.clientUsers.filter(cu => cu.clientId !== id);
    this.data.projects = this.data.projects.filter(p => p.clientId !== id);
    this.data.reports = this.data.reports.filter(r => r.clientId !== id);
    this.data.invoices = this.data.invoices.filter(inv => inv.clientId !== id);
    this.save();
    return true;
  }

  getClientUsers(): DBClientUser[] {
    return this.data.clientUsers;
  }

  createClientUser(cu: DBClientUser): DBClientUser {
    this.data.clientUsers.push(cu);
    this.save();
    return cu;
  }

  updateClientUserPassword(id: string, passwordPlain: string): boolean {
    const user = this.data.clientUsers.find(u => u.id === id);
    if (!user) return false;
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(passwordPlain, salt, 1000, 64, 'sha512').toString('hex');
    user.passwordHash = `${salt}:${hash}`;
    this.save();
    return true;
  }

  // Projects & Deliverables
  getProjects(): DBProject[] {
    return this.data.projects;
  }

  createProject(p: Omit<DBProject, 'id' | 'created_at'>): DBProject {
    const project: DBProject = {
      ...p,
      id: 'proj-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.projects.push(project);
    this.save();
    return project;
  }

  updateProject(id: string, updates: Partial<DBProject>): DBProject | null {
    const proj = this.data.projects.find(p => p.id === id);
    if (!proj) return null;
    Object.assign(proj, updates);
    this.save();
    return proj;
  }

  getDeliverables(): DBDeliverable[] {
    return this.data.deliverables;
  }

  createDeliverable(d: Omit<DBDeliverable, 'id' | 'created_at'>): DBDeliverable {
    const deliv: DBDeliverable = {
      ...d,
      id: 'deliv-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.deliverables.push(deliv);
    this.save();
    return deliv;
  }

  updateDeliverable(id: string, updates: Partial<DBDeliverable>): DBDeliverable | null {
    const d = this.data.deliverables.find(item => item.id === id);
    if (!d) return null;
    Object.assign(d, updates);
    this.save();
    return d;
  }

  // Reports
  getReports(): DBReport[] {
    return this.data.reports;
  }

  createReport(r: Omit<DBReport, 'id' | 'created_at'>): DBReport {
    const report: DBReport = {
      ...r,
      id: 'rep-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.reports.push(report);
    
    // Auto Create Activity Feed item if published
    if (report.isPublished) {
      this.data.activityLogs.push({
        id: 'al-' + crypto.randomUUID(),
        type: 'report.published',
        description: `Monthly Systems Report published: "${report.title}" for client ID: ${report.clientId}.`,
        created_at: new Date().toISOString()
      });
    }

    this.save();
    return report;
  }

  updateReport(id: string, updates: Partial<DBReport>): DBReport | null {
    const report = this.data.reports.find(r => r.id === id);
    if (!report) return null;
    Object.assign(report, updates);
    this.save();
    return report;
  }

  // Invoices
  getInvoices(): DBInvoice[] {
    return this.data.invoices;
  }

  createInvoice(i: Omit<DBInvoice, 'id' | 'created_at'>): DBInvoice {
    const inv: DBInvoice = {
      ...i,
      id: 'inv-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.invoices.push(inv);
    this.save();
    return inv;
  }

  updateInvoice(id: string, updates: Partial<DBInvoice>): DBInvoice | null {
    const inv = this.data.invoices.find(item => item.id === id);
    if (!inv) return null;
    Object.assign(inv, updates);
    this.save();
    return inv;
  }

  // Announcements
  getAnnouncements(): DBAnnouncement[] {
    return this.data.announcements;
  }

  createAnnouncement(a: Omit<DBAnnouncement, 'id' | 'created_at'>): DBAnnouncement {
    const ann: DBAnnouncement = {
      ...a,
      id: 'ann-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.announcements.push(ann);
    this.save();
    return ann;
  }

  // Campaign Metrics
  getCampaignMetrics(): DBCampaignMetric[] {
    return this.data.campaignMetrics;
  }

  createCampaignMetric(cm: Omit<DBCampaignMetric, 'id'>): DBCampaignMetric {
    const metric: DBCampaignMetric = {
      ...cm,
      id: 'metric-' + crypto.randomUUID()
    };
    this.data.campaignMetrics.push(metric);
    this.save();
    return metric;
  }

  updateCampaignMetric(id: string, updates: Partial<DBCampaignMetric>): DBCampaignMetric | null {
    const met = this.data.campaignMetrics.find(m => m.id === id);
    if (!met) return null;
    Object.assign(met, updates);
    this.save();
    return met;
  }

  deleteCampaignMetric(id: string): boolean {
    const index = this.data.campaignMetrics.findIndex(m => m.id === id);
    if (index === -1) return false;
    this.data.campaignMetrics.splice(index, 1);
    this.save();
    return true;
  }

  // Tasks
  getTasks(): DBTask[] {
    return this.data.tasks;
  }

  createTask(t: Omit<DBTask, 'id' | 'created_at'>): DBTask {
    const task: DBTask = {
      ...t,
      id: 'task-' + crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    this.data.tasks.push(task);
    this.save();
    return task;
  }

  updateTask(id: string, updates: Partial<DBTask>): DBTask | null {
    const task = this.data.tasks.find(tk => tk.id === id);
    if (!task) return null;
    Object.assign(task, updates);
    this.save();
    return task;
  }

  deleteTask(id: string): boolean {
    const index = this.data.tasks.findIndex(tk => tk.id === id);
    if (index === -1) return false;
    this.data.tasks.splice(index, 1);
    this.save();
    return true;
  }

  // Logs and Feeds
  getActivityLogs(): DBActivityLog[] {
    return this.data.activityLogs;
  }

  logActivity(type: string, description: string): DBActivityLog {
    const log: DBActivityLog = {
      id: 'al-' + crypto.randomUUID(),
      type,
      description,
      created_at: new Date().toISOString()
    };
    this.data.activityLogs.unshift(log);
    this.save();
    return log;
  }

  getAuditLogs(): DBAuditLog[] {
    return this.data.auditLogs;
  }

  logAudit(username: string, action: string, details: string, ip: string): DBAuditLog {
    const log: DBAuditLog = {
      id: 'au-' + crypto.randomUUID(),
      username,
      action,
      details,
      ip,
      created_at: new Date().toISOString()
    };
    this.data.auditLogs.unshift(log);
    this.save();
    return log;
  }

  // Webhook Outbox Logs
  getWebhookLogs(): DBWebhookLog[] {
    return this.data.webhookLogs;
  }

  logWebhook(event: string, payload: any, status: 'success' | 'failed', response: string): DBWebhookLog {
    const log: DBWebhookLog = {
      id: 'whl-' + crypto.randomUUID(),
      event,
      payload: JSON.stringify(payload),
      status,
      response,
      created_at: new Date().toISOString()
    };
    this.data.webhookLogs.unshift(log);
    this.save();
    return log;
  }

  getIntegrationSettings(): DBIntegrationSettings {
    return this.data.integrationSettings;
  }

  updateIntegrationSettings(updates: Partial<DBIntegrationSettings>): DBIntegrationSettings {
    this.data.integrationSettings = {
      ...this.data.integrationSettings,
      ...updates
    };
    this.save();
    return this.data.integrationSettings;
  }

  // Notifications Inner System
  getNotifications(): DBNotification[] {
    return this.data.notifications;
  }

  createNotification(userId: string, title: string, content: string): DBNotification {
    const notif: DBNotification = {
      id: 'notif-' + crypto.randomUUID(),
      userId,
      title,
      content,
      read: false,
      created_at: new Date().toISOString()
    };
    this.data.notifications.unshift(notif);
    this.save();
    return notif;
  }

  markNotificationRead(id: string): boolean {
    const notif = this.data.notifications.find(n => n.id === id);
    if (!notif) return false;
    notif.read = true;
    this.save();
    return true;
  }
}

export const db = new MicroDB();
