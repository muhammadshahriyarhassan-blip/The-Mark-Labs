import { ServiceDetail, IndustryDetail, CaseStudy, InsightArticle } from './types';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'google-ppc',
    title: 'Google PPC Advertising',
    shortDesc: 'Capture high-intent traffic instantly with search, shopping, and performance max campaign architectures.',
    heroStatement: 'Intercept High-Intent Buyers at the Absolute Moment of Need',
    growthGap: 'Most agencies deploy Google Ads with lazy broad-match terms, failing to exclude negative keyword spillover, leading to a 30-40% budget waste on low-priority or informational queries.',
    ourSystem: 'We construct multi-layer negative structures, tight single-keyword ad group (SKAG) principles, and value-based bidding configurations. We feed clear offline conversion data back to Google’s algorithm to optimize for real margin, not just simple clicks.',
    methodology: [
      'Advanced Semantic Keyword Modeling & Tiered Bidding',
      'Intelligent Match-Type Segmentation & Cross-Negatives',
      'Value-Based Offline Conversion Tracking Integrations',
      'Responsive Search Ad (RSA) Optimization for CTR & Ad Strength'
    ],
    metrics: [
      { label: 'CPA Reduction', value: '38%', subtext: 'Average drop in Acquisition Cost' },
      { label: 'Conversion Volume', value: '+140%', subtext: 'Increase in qualified inbound leads' },
      { label: 'Search Impression Share', value: '78%', subtext: 'Dominance in target local zip codes/categories' }
    ],
    deliverables: [
      'Keyword Research & Competitive Threat Mapping',
      'Account Audit & Structured Re-organization',
      'Copywriting & Ad Asset Production',
      'Custom Bid Strategy Orchestration',
      'Weekly Search Term Expansion & Negative Exclusions'
    ],
    diagnosticSteps: [
      { title: 'Semantic Audit', description: 'Isolate historical search terms and eliminate search terms bleeding budget into irrelevant queries.' },
      { title: 'Ad Asset Overhaul', description: 'Write compelling, benefits-driven copy focusing on premium pain points to attract high-tier clients.' },
      { title: 'Bid Rule Restructuring', description: 'Calibrate target impression share and smart maximizer bids to maintain stable exposure levels.' }
    ]
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram)',
    shortDesc: 'Unlock scalable interruption-based growth through high-velocity creative testing and custom algorithmic targeting.',
    heroStatement: 'Drive Scalable Growth Through Cinematic Ad Creative & Broad Algorithmic Match',
    growthGap: 'Standard setups depend on outdated, narrow-audience interests or pixel metrics, resulting in audience fatigue within 14 days and rising dynamic acquisition costs.',
    ourSystem: 'We transition campaigns to simplified account consolidation paired with hyper-velocity creative testing. By producing high-production-value static and motion creatives, we let top-tier assets carry the weight of targeting.',
    methodology: [
      'Velocity Testing Framework (5 new creative concepts weekly)',
      'Simplified Account Core Structure (No audience overlaps)',
      'CBO and Adv+ Campaign Architecture Optimization',
      'First-Party Data Feedback Loops'
    ],
    metrics: [
      { label: 'Creative ROI Increase', value: '2.4x', subtext: 'In creative testing phases' },
      { label: 'Average ROAS Increase', value: '+62%', subtext: 'Across scale budgets' },
      { label: 'Time-to-Fatigue', value: '6wks', subtext: 'Extended creative lifespan' }
    ],
    deliverables: [
      'Creative Performance Audit',
      'High-Conversion Video Scripting & Design Hooks',
      'Broad Targeting Campaign Optimization',
      'Audience Segments Matching for Retention',
      'Weekly Ad Asset Refresh'
    ],
    diagnosticSteps: [
      { title: 'Creative Performance Audit', description: 'Deconstruct historical asset performance and isolate top-performing design and copy hooks.' },
      { title: 'Structural Cleanse', description: 'Merge overlapping target groups, move budgets to CBO, and eliminate auction overlap.' },
      { title: 'Creative Hook Testing', description: 'Deploy multiple distinct headlines, lengths, and angles systematically to determine clear winners.' }
    ]
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    shortDesc: 'Unify your paid channels into a single, cohesive customer acquisition machine with shared target KPIs.',
    heroStatement: 'Cross-Channel Acquisition Architecture Built For Predictable Monthly Scaling',
    growthGap: 'Channels analyzed in silos result in false attribution. Companies over-allocate budgets to retargeting and duplicate metrics, blinding them to actual high-impact opportunities.',
    ourSystem: 'We deploy a unified cross-channel strategy encompassing search, social, display, and email, keeping blended Customer Acquisition Cost (CAC) and Lifetime Value (LTV) at the forefront of growth decisions.',
    methodology: [
      'Blended Target CAC & Marketing Efficiency Ratio (MER) Framework',
      'Multi-Touch Attribution Auditing & Clean Native Mapping',
      'Omnipresent Dynamic Retargeting Schemes',
      'Cohesive Channel Scaling Adjustments'
    ],
    metrics: [
      { label: 'Blended MER Increase', value: '+45%', subtext: 'Efficiency of total marketing spend' },
      { label: 'Attribution Error Reduction', value: '90%', subtext: 'Decrease in duplicate conversions' },
      { label: 'LTV to CAC Ratio', value: '4.2:1', subtext: 'Outstanding unit economics' }
    ],
    deliverables: [
      'Comprehensive Multi-Channel Masterplan',
      'Custom Marketing Efficiency Dashboard Config',
      'Aggressive Budget Optimization & Re-allocation',
      'LTV-Driven Audience Modeling'
    ],
    diagnosticSteps: [
      { title: 'Attribution Audit', description: 'Clean platform analytics, configure unified UTM structures, and set up clear multi-touch attribution mappings.' },
      { title: 'Cross-Channel Spend Rebalancing', description: 'Shift budget away from saturated channels to discover untapped high-intent platforms.' },
      { title: 'Dynamic Message Sequencing', description: 'Implement non-intrusive, unified creative pipelines across search and scroll feeds.' }
    ]
  },
  {
    id: 'lead-generation-funnels',
    title: 'Lead Generation Funnels',
    shortDesc: 'Replace static inquiry forms with multi-step interactive flows that qualify prospects and filter out unqualified leads.',
    heroStatement: 'Capture, Qualify, and Filter Prospects Systematically in Real-Time',
    growthGap: 'Traditional single-page, long-form fields or generic contact sheets suffer from low completion rates and provide list-noise for sales teams to manually filter through.',
    ourSystem: 'We construct elegant, conversational multi-step qualification engines. We collect premium data points (budget, timeline, current systems) in an interactive flow that excites high-tier leads and discourages tire-kickers.',
    methodology: [
      'Interactive Step-By-Step Micro-Inquiries',
      'Psychological Commitment Sequencing (Simple questions first)',
      'Automated SMS & Email CRM Routing & Real-time Alerts',
      'Native Lead Scoring Logic Integration'
    ],
    metrics: [
      { label: 'Lead Quality Improvement', value: '3.2x', subtext: 'Inbound leads fitting target criteria' },
      { label: 'Conversion Rate Boost', value: '+54%', subtext: 'On overall page-to-qualified lead' },
      { label: 'CRM Sync Speed', value: '<5s', subtext: 'Lead routing to sales reps' }
    ],
    deliverables: [
      'Custom Multi-step Funnel Architecture Draft',
      'Interactive UI/UX Form Crafting & Branding',
      'Conditional Logic Mapping & Lead Scoring Rules',
      'HubSpot, ActiveCampaign, or Salesforce Integration'
    ],
    diagnosticSteps: [
      { title: 'Friction Assessment', description: 'Locate conversion drops across the current inquiry forms and streamline fields.' },
      { title: 'Value Anchoring', description: 'Inject strong micro-commitments and case insights inside the form flow for motivation.' },
      { title: 'CRM Route Mapping', description: 'Set up instant automated sequences to make contact within the gold standard 5-minute window.' }
    ]
  },
  {
    id: 'landing-page-optimization',
    title: 'Landing Page Optimization',
    shortDesc: 'Turn valuable paid traffic into actions with bespoke, lightning-fast static experience pages.',
    heroStatement: 'Bespoke, Lightning-Fast Landing Experiences Built to Spark Commercial Action',
    growthGap: 'Driving paid target campaigns to a standard corporate homepage causes immediate choice paralysis and a conversion sub-1.5%.',
    ourSystem: 'We construct standalone, distraction-free landing platforms tailored to a single ad angle. Clean structural hierarchy, fast serverless response, and high-contrast styling drive direct decisions.',
    methodology: [
      'Single-Goal Layout Engineering',
      'Speed Metrics & Core Web Vitals Optimization',
      'A/B Testing Messaging Framework (Value Hooks)',
      'Clear Visual Information Hierarchy Design'
    ],
    metrics: [
      { label: 'Landing Conversion Rate', value: '6.4%', subtext: 'Portfolio average conversion rate' },
      { label: 'Bounce Rate Reduction', value: '-29%', subtext: 'More users continuing through the page' },
      { label: 'Lighthouse Performance Score', value: '98/100', subtext: 'Immediate page render times' }
    ],
    deliverables: [
      'High-Conversion Landing Page Blueprint & Visual Copywriting',
      'Fast Modern Responsive Development',
      'Frictionless Form Integration & Event Analytics Tracking',
      'Continuous Conversion Rate Optimization (CRO) Testing'
    ],
    diagnosticSteps: [
      { title: 'Heatmap & Layout Review', description: 'Track actual user behavior to clear away dead zones and layout confusion.' },
      { title: 'Speed Polish', description: 'Analyze script payloads, minify designs, and compress images to achieve sub-second render speeds.' },
      { title: 'Visual Value Refocusing', description: 'Clean up complex page layouts to ensure the main value benefits stand out instantly.' }
    ]
  },
  {
    id: 'conversion-strategy',
    title: 'Conversion Strategy (CRO)',
    shortDesc: 'Squeeze more enterprise value from existing traffic through data-driven user testing, heatmaps, and psychological optimization.',
    heroStatement: 'Apply Rigorous Data Science to Optimize Your Commercial Digital Architecture',
    growthGap: 'Decisions about web modifications are typically based on subjective internal opinions, not on real user interaction metrics and behavioral flow data.',
    ourSystem: 'We run objective qualitative audit processes: heatmapping, scroll depth analysis, and interactive user reviews. Every suggested update is a hypotheses designed to scale commercial outputs.',
    methodology: [
      'Behavioral Heatmap & User Session Pattern Mapping',
      'Structured Hypotheses Drafting & A/B testing',
      'Psychological Friction Audits',
      'Checkout & Conversion Funnel Streamlining'
    ],
    metrics: [
      { label: 'Average Growth Lift', value: '28%', subtext: 'Without increasing raw traffic spend' },
      { label: 'A/B Tests Completed Monthly', value: '4+', subtext: 'Systematic testing cycles' },
      { label: 'Drop-off Minimization', value: '35%', subtext: 'Reduction in checkout funnel exits' }
    ],
    deliverables: [
      'Comprehensive Behavioral & UX Report',
      'Prioritized Testing Backlog (Based on uplift vs effort)',
      'A/B Test Design Mockups & Asset Production',
      'Conversion Lift Analytical Sign-off'
    ],
    diagnosticSteps: [
      { title: 'UX Analytics Review', description: 'Examine detailed funnel conversion drops in and out of critical path sections.' },
      { title: 'Hypothesis Mapping', description: 'Formulate precise modifications targets based on emotional and logical user criteria.' },
      { title: 'Dynamic Testing Integration', description: 'Install testing modules to run parallel live tests cleanly and safely.' }
    ]
  },
  {
    id: 'branding-and-identity',
    title: 'Branding & Identity',
    shortDesc: 'Establish status and command premium rates by modernizing your visual identity, values, and guidelines.',
    heroStatement: 'Command High-Value Trust Through Clear Visual Status & Brand Positioning',
    growthGap: 'Weak, outdated, or confusing brand visual guidelines invite low-value requests and price-sensitive tier-two leads.',
    ourSystem: 'We guide established businesses through a comprehensive brand modernization. We clarify messaging, select elegant bespoke typography, outline premium design libraries, and command market respect.',
    methodology: [
      'Strategic Commercial Market Positioning Audits',
      'High-End Typography Pairing & Balanced Asset Layouts',
      'Modern Color Palette Selection & Guidelines Documentation',
      'Consistent Visual Asset Blueprints for All Channels'
    ],
    metrics: [
      { label: 'Price Premium Ability', value: 'Yes', subtext: 'Enables high-margin positioning' },
      { label: 'Brand Recall Increase', value: 'x2.2', subtext: 'Among target market audiences' },
      { label: 'Sales Close Acceleration', value: '+30%', subtext: 'Fewer sales calls required' }
    ],
    deliverables: [
      'Integrated Positioning & Messaging Guide',
      'Custom Modern Brand Signature (Logo Suite)',
      'Luxurious Typography Systems & Layout Guidelines',
      'High-Resolution Core Branding Guide PDF'
    ],
    diagnosticSteps: [
      { title: 'Positioning Assessment', description: 'Benchmark current brand assets against leading market competitors.' },
      { title: 'Visual Foundations Reconstruction', description: 'Select solid premium typographic fonts, structured spacing systems, and colors.' },
      { title: 'Unified Guide Production', description: 'Compile rigorous, scalable brand execution guides to guarantee cross-channel consistency.' }
    ]
  },
  {
    id: 'website-development',
    title: 'Website Development',
    shortDesc: 'High-performance bespoke digital architectures built with modern framework stacks for unparalleled speed and security.',
    heroStatement: 'Engineered For Enterprise Growth: Bespoke, Modern Full-Stack Platforms',
    growthGap: 'Slow WordPres platforms loaded with dozens of plugins slow down responsive feel, expose security flaws, and cause critical structural errors.',
    ourSystem: 'We build beautiful static and dynamic websites using React and Vite, styled with modern Tailwind CSS. Highly performant, completely secure, and optimized for immediate lead qualification.',
    methodology: [
      'Static-Site React & Jamstack Speed Architecture',
      'Responsive Fluid Spacing for Every Device Screen',
      'Clean Semantic Code Built For SEO Crawlers',
      'Accessible Typography Configurations for Screen Readers'
    ],
    metrics: [
      { label: 'Page Load Benchmark', value: '<0.8s', subtext: 'Incredibly responsive interactivity' },
      { label: 'Security Vulnerabilities', value: '0', subtext: 'Complete protection from simple web exploits' },
      { label: 'Mobile Performance Lift', value: '+85%', subtext: 'Performance on mobile signals' }
    ],
    deliverables: [
      'Custom Built React-Vite Production-Ready Site',
      'Interactive Custom Components & Lead Qualification Modules',
      'Frictionless Content Asset CMS Structuring',
      'Complete Source Code Export & Clean Workspace handoff'
    ],
    diagnosticSteps: [
      { title: 'Platform Evaluation', description: 'Audit current platform and isolate script bloating and severe performance issues.' },
      { title: 'Structural Prototyping', description: 'Draft a clean structural wireframe focusing on high-end typography and interactive features.' },
      { title: 'React Deployment', description: 'Write pristine TypeScript interfaces and style using native Tailwind utilities.' }
    ]
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    shortDesc: 'Drive repeatable, compounding commercial intent traffic by climbing the organic rankings for key search terms.',
    heroStatement: 'Organic Command of Compounding High-Intent Keywords That Drive Revenue',
    growthGap: 'Standard SEO agencies deliver superficial keyword research and useless blog posts, completely ignoring core web vitals and real conversions.',
    ourSystem: 'We focus on search terms that show high buyer intent. We perform thorough technical optimization, develop actionable conversion-oriented content maps, and secure valuable links to build long-term site value.',
    methodology: [
      'High-Intent Buyer Commercial Keyword Analysis',
      'Server-side Optimization & Speed Auditing',
      'E-E-A-T Editorial Guidelines Compliance (Expertise & Trust)',
      'Structural Link Building Campaigns'
    ],
    metrics: [
      { label: 'Organic High-Intent Traffic', value: '+180%', subtext: 'In compounding 6-12 month trends' },
      { label: 'Top-3 Keyword Placements', value: '45+', subtext: 'For high-difficulty buyer queries' },
      { label: 'Compounding Value ROI', value: '4.8x', subtext: 'Estimated savings vs equivalent PPC ad cost' }
    ],
    deliverables: [
      'In-Depth Commercial Semantic Mapping',
      'Technical SEO Site Audit & Schema Configs',
      'Conversion-Optimized Editorial Calendar',
      'Quarterly Performance Metrics & Rank Tracking Reports'
    ],
    diagnosticSteps: [
      { title: 'Technical Audit', description: 'Resolve deep structural search index issues, clean duplicate pages, and insert rich schema data.' },
      { title: 'Buyer-Intent Analysis', description: 'Identify other keywords that align directly with active research by high-budget clients.' },
      { title: 'Content Engine Overhaul', description: 'Rewrite core surface pages to emphasize expertise, proof, and high authority.' }
    ]
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    shortDesc: 'Infuse your visual storytelling with cinematic art direction that elevates your brand and sets you apart.',
    heroStatement: 'Art Direction That Commands Attention and Establishes Elevated Market Status',
    growthGap: 'Most technical agencies completely ignore aesthetics, using generic clip art and uninspired layouts that look cheap and unprofessional.',
    ourSystem: 'We balance technical performance with meticulous creative design. We direct custom product mockups, premium layouts, and elegant styling guides that establish emotional authority.',
    methodology: [
      'High-End Narrative Styling & Concept Artboarding',
      'Consistent Modern Typography Pairing & Tracking Controls',
      'Cinematic Color & Lighting Guidelines for Media Production',
      'Minimalist Grid Systems Balancing Dynamic Negative Space'
    ],
    metrics: [
      { label: 'Design Engagement Lift', value: '2.5x', subtext: 'In audience visual attention retention' },
      { label: 'Brand Authority Score', value: 'Unrivaled', subtext: 'Compared directly to sector rivals' },
      { label: 'Media Production Cost Saved', value: '40%', subtext: 'Via structured guidelines' }
    ],
    deliverables: [
      'Comprehensive Creative Concepts Moodboard',
      'Custom Layout Schematics & Styling System',
      'Digital Production Assets Art Direction Blueprint',
      'On-Brand High-Quality Vector Icon & Illustration Suite'
    ],
    diagnosticSteps: [
      { title: 'Brand Aesthetic Audit', description: 'Review current customer-facing media and clean away generic templates.' },
      { title: 'Art Direction Blueprinting', description: 'Assemble cohesive aesthetic references, layout schemes, and rules.' },
      { title: 'Implementation Oversight', description: 'Fine-tune tracking, kerning, padding constraints, and transitions to ensure a polished look.' }
    ]
  }
];

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    id: 'healthcare',
    title: 'Healthcare & Specialty Groups',
    shortDesc: 'Scalable lead systems for high-value elective operations, private clinics, and functional health groups.',
    marketPain: 'Healthcare groups struggle with strict advertising policy limitations, high friction contact forms, and unqualified, budget-sensitive leads that clog manual intake call queues.',
    opportunityStatement: 'Establish a HIPAA-compliant qualification funnel that educates patients on the specific advantages of elective procedures, pre-qualifying intent and budget before scheduling a call.',
    systemSolution: 'We deploy high-intent search ads combined with interactive clinical assessment funnels, sorting patients dynamically by treatment priority, leading to clear, highly cost-effective outcomes.',
    keyStrategies: [
      'Strict Local Search Ad Geo-Targeting & Multi-Location Structuring',
      'Step-by-Step Functional Pre-Consultation Interactive Quizzes',
      'High-Authority Creative Ads Highlighting Verified Surgeon Outcomes',
      'Direct EHR/CRM HIPAA-Compliant Automated Lead Routing'
    ],
    metrics: [
      { label: 'Qualified Consults', value: '+112%', subtext: 'Inbound elective surgery requests' },
      { label: 'CPL Reduction', value: '31%', subtext: 'In cost per qualified patient acquisition' },
      { label: 'Patient Retention ROAS', value: '5.2x', subtext: 'First-year primary treatment value flow' }
    ],
    caseStudyRefId: 'sovereign-health',
    imageHref: '/src/assets/images/ind_healthcare_1779402723830.png'
  },
  {
    id: 'fitness',
    title: 'Fitness & Premium Apparel Brands',
    shortDesc: 'Modernize conversion flows and advertising structures to unlock high-margin premium performance.',
    marketPain: 'Low-quality imagery, unoptimized checkout experiences, and overly-broad social media targeting result in low conversion rates (under 1.5%) and high acquisition costs.',
    opportunityStatement: 'Capture consumer attention through cinematic video, build fast landing pages for key product lines, and simplify checkout processes to maximize cart margins.',
    systemSolution: 'We build elegant, high-performance static product showcases styled with responsive Tailwind CSS. Complemented by professional campaign creative testing, this drives consistent, profitable growth.',
    keyStrategies: [
      'Simplified Target Testing Accounts Focusing on High-Velocity Creative Concepts',
      'Speed-optimized Static Visual Single-Product Landing Pages',
      'Frictionless Digital Checkouts Minimizing Drop-offs',
      'Dynamic Retargeting Highlighting Video Reviews & Styling'
    ],
    metrics: [
      { label: 'Conversion Lift', value: '3.8%', subtext: 'Average purchase rate optimization' },
      { label: 'Return On Ad Spend', value: '4.6x', subtext: 'Attributed digital ROAS' },
      { label: 'Cart Value Increase', value: '24%', subtext: 'Via structured upsell systems' }
    ],
    caseStudyRefId: 'aura-athlete',
    imageHref: '/src/assets/images/ind_fitness_1779402746572.png'
  },
  {
    id: 'home-services',
    title: 'Home Services & Commercial Contracting',
    shortDesc: 'Automate high-intent booking systems to secure contract leads in valuable target zip codes.',
    marketPain: 'Relying exclusively on low-margin shared platforms leads to intense price competition and limits access to premium projects.',
    opportunityStatement: 'Build a premium local brand that commands authority, and use high-intent search ads to connect directly with homeowners seeking quality services.',
    systemSolution: 'We build high-converting local landing pages and connect them directly with high-intent search campaigns, ensuring priority leads route straight to your scheduling team in real-time.',
    keyStrategies: [
      'Targeted Zip-Code Search Campaigns Excluding Low-Value Work',
      'Instant Quote Estimation Forms Pre-Qualifying Property Details',
      'Structured Landing Interfaces Highlighting Guarantees & Real Work',
      'Systematic Email and Text Alerts for Immediate Lead Inquiries'
    ],
    metrics: [
      { label: 'Local Search Lead Volume', value: '+156%', subtext: 'Inbound high-value project leads' },
      { label: 'Booking Rate', value: '64%', subtext: 'Lead convert to booked service' },
      { label: 'Average Ticket Value', value: '38%', subtext: 'Increase in primary project scope size' }
    ],
    imageHref: '/src/assets/images/ind_home_services_1779402770683.png'
  },
  {
    id: 'education',
    title: 'Higher Education & Private Academies',
    shortDesc: 'Attract committed, high-quality students through structured information funnels and brand positioning.',
    marketPain: 'Vague program definitions, sluggish inquiry responses, and standard forms lead to high drop-offs and poor enrollment rates.',
    opportunityStatement: 'Deploy specialized academic program guides, simplified qualification flows, and professional branding that establishes institutional trust.',
    systemSolution: 'We implement modern structured registration portals that pre-qualify applicants by academic focus, budget, and timeline, increasing enrollment conversions.',
    keyStrategies: [
      'Program-Specific Search Campaigns Targeting Motivated Students',
      'Premium Custom Guidance Landing Booklets Matching Digital Branding',
      'CRM automation Sorting Enrollee Priority Scales Instantly',
      'Authentic Video Placement Campaigns Illustrating Student Success'
    ],
    metrics: [
      { label: 'Total Enrollment', value: '+42%', subtext: 'Year-over-year qualified enrollment lists' },
      { label: 'Inquiry-to-Enrollment Rate', value: '3.4%', subtext: 'Highly efficient funnel conversion' },
      { label: 'Ad Acquisition Cost', value: '-22%', subtext: 'Decrease in total student acquisition cost' }
    ],
    imageHref: '/src/assets/images/ind_education_1779402791929.png'
  },
  {
    id: 'restaurants',
    title: 'Premium Hospitality & Restaurant Groups',
    shortDesc: 'Elevate culinary brand experiences, private banquets bookings, and digital ordering retention architectures.',
    marketPain: 'Relying on low-volume delivery aggregators erodes profit margins, while generic templates fail to capture the premium atmosphere of fine dining establishments.',
    opportunityStatement: 'Modernize digital menus with clean layouts, implement streamlined private reservation systems, and utilize visual social campaigns to secure lucrative catering bookings.',
    systemSolution: 'We develop beautiful, ultra-fast custom digital menu systems styled with Tailwind CSS, and launch targeted visual campaigns focusing on high-revenue corporate parties.',
    keyStrategies: [
      'Search Ad Configurations Focusing on High-Margin Corporate Events',
      'High-Speed Menu Experience Engineered for Responsive Mobile Loading',
      'Cinematic Social Media Visual Campaigns Highlighting Atmosphere',
      'Polished and Effortless Booking Systems for Private Inquiries'
    ],
    metrics: [
      { label: 'Banquets Lead Volume', value: 'x2.8', subtext: 'Inbound high-margin corporate party sales' },
      { label: 'Menu Conversion Speed', value: '<1s', subtext: 'Instant load, reducing menu exit rates' },
      { label: 'Direct Booking Revenue', value: '+48%', subtext: 'Increase in banquet bookings' }
    ],
    imageHref: '/src/assets/images/ind_restaurants_1779402810611.png'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce & Direct To Consumer',
    shortDesc: 'Scale margins and customer lifetime value through structured performance pipelines and custom landing layouts.',
    marketPain: 'Unpredictable performance fluctuations, rise in raw acquisition cads, and low returning customer counts choke profit growth.',
    opportunityStatement: 'Deploy high-converting landing pages for your top-tier products, build structured email retention systems, and direct ads to stable interest parameters.',
    systemSolution: 'We optimize complete acquisition structures, creating high-speed product flows that encourage purchases and maximize cart value.',
    keyStrategies: [
      'Multi-Angle Creative Testing Protocols Aimed at Specific Customer Profiles',
      'Tailwind-Optimized Product Landing Experiences with Sticky Purchase Elements',
      'Automated Post-Purchase Sequences focused on Upselling & Retention',
      'Deep Attribution Workflows Tracking Blended Daily Growth Progress'
    ],
    metrics: [
      { label: 'Average ROAS Scaled', value: '4.2x', subtext: 'Across sustained high budget volumes' },
      { label: 'Average Order Value (AOV)', value: '+29%', subtext: 'Through optimized upsells' },
      { label: 'First-Month LTV Boost', value: '35%', subtext: 'Via structured welcome flows' }
    ],
    caseStudyRefId: 'aura-athlete',
    imageHref: '/src/assets/images/ind_ecommerce_1779402830097.png'
  },
  {
    id: 'energy',
    title: 'Clean Energy & Solar Providers',
    shortDesc: 'Connect with high-intent property owners looking to transition to sustainable, energy-efficient solutions.',
    marketPain: 'Flooded with unqualified registrations from low-effort landing templates, sales teams waste valuable time on leads lacking appropriate home ownership or credit score parameters.',
    opportunityStatement: 'Deploy specialized property solar assessments that pre-qualify roof alignment, solar suitability, and financial parameters before booking calls.',
    systemSolution: 'We build high-converting local solar assessment systems and pair them with high-intent search ads inside viable local grids.',
    keyStrategies: [
      'Interactive Roof Evaluation Flows Pre-Qualifying Property Owners',
      'High-Intent Regional Search Campaigns Targeting Active Buyers',
      'Visual Landing Layouts illustrating Immediate Financial Returns',
      'Automated Routing Syncing High-Intent Leads Directly with Advisors'
    ],
    metrics: [
      { label: 'Qualified Energy Inbound', value: '+140%', subtext: 'Leads meeting roof and budget requirements' },
      { label: 'Cost Per Appointed Lead', value: '-35%', subtext: 'Acquisition spending optimization' },
      { label: 'Contract Conversion Rate', value: '18%', subtext: 'Lead-to-closed solar install' }
    ],
    caseStudyRefId: 'verdant-solar',
    imageHref: '/src/assets/images/ind_energy_1779402852453.png'
  }
];

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: 'sovereign-health',
    title: 'Hyper-Scale Lead Generation for a Multi-Location Healthcare Group',
    clientName: 'Sovereign Health Group',
    industry: 'Healthcare & Specialty Groups',
    scope: ['Google PPC Optimization', 'Lead Generation Funnels', 'Landing Page Optimization', 'Conversion Strategy'],
    metrics: [
      { label: 'Increase in Elective Surgeries', value: '+112%' },
      { label: 'Reduction in Cost Per Lead', value: '31%' },
      { label: 'Qualified Patient Consults', value: '1,450/mo' },
      { label: 'Google Search Share', value: '78%' }
    ],
    context: 'Sovereign Health Group manages 14 elective surgery clinics across the United States. Historically, they depended on general brand awareness campaigns and outdated landing pages, resulting in a high volume of low-quality patient inquiries and a flat enrollment rate.',
    growthGaps: [
      'Inefficient generic broad-match keyword campaigns, which wasted 34% of the PPC budget on search terms unrelated to actual procedures.',
      'Unstructured corporate homepages that overwhelmed potential patients with technical medical jargon, rather than speaking directly to treatment benefits.',
      'Sluggish CRM integrations that delayed patient follow-up, causing leads to go cold before scheduling consultations.'
    ],
    strategyImplemented: [
      'Completely restructured the Google Search account, introducing high-intent exact match keywords and custom landing pages for specific elective treatments.',
      'Designed and deployed an interactive visual assessment quiz to pre-qualify patients based on symptoms, timeline, and health insurance/budget.',
      'Configured secure, real-time lead routing to immediately notify clinic coordinators of incoming high-priority patient inquiries.'
    ],
    funnelChanges: [
      'Replaced a generic "Contact Us" form with a clean, supportive, multi-step health questionnaire.',
      'Developed sleek, responsive treatment-specific landing pages highlighting patient testimonial videos, board-certified credentials, and simple payment plans.',
      'Configured value-based bidding targets in Google Search to dynamically adjust exposure toward high-value treatments with higher profit margins.'
    ],
    outcomes: [
      'Inbound requests for elective procedures climbed by 112% within the first 90 days.',
      'Total Patient Acquisition Cost (CPL) decreased by 31%, optimizing overall marketing efficiency.',
      'Achieved a massive 78% regional Google Search share, establishing industry dominance within target metropolitan markets.'
    ]
  },
  {
    id: 'aura-athlete',
    title: '6.4x ROI Conversion Redesign for Premium Fitness Apparel Brand',
    clientName: 'Aura Athlete',
    industry: 'Fitness & Premium Apparel Brands',
    scope: ['Meta Ads Optimization', 'Website Development', 'Creative Direction', 'Conversion Strategy'],
    metrics: [
      { label: 'E-commerce Conversion Rate', value: '3.8%' },
      { label: 'Increase in Average Cart Value', value: '29%' },
      { label: 'Attributed Social ROAS', value: '4.6x' },
      { label: 'Mobile Checkout Speed Lift', value: '+85%' }
    ],
    context: 'Aura Athlete is a premium fitness lifestyle brand in the UK and US markets. While their brand visual identity was strong, they struggled with high checkout bounce rates and plateaued advertising ROAS (hovering below 1.8x).',
    growthGaps: [
      'Slow mobile page load speeds (averaging 4.8 seconds) that led to high bounce rates among social media visitors.',
      'Over-complicated multi-step checkout processes that caused potential buyers to abandon their carts.',
      'Creative fatigue from running identical image-based ad creatives for over six months, leading to high cost per mile (CPM) costs.'
    ],
    strategyImplemented: [
      'Designed and developed a lightning-fast custom React product showcase using Vite and Tailwind CSS, dropping page load speeds below one second.',
      'Implemented a streamlined single-page slide-out cart drawer featuring integrated product upsells, reducing decision-making friction.',
      'Launched a high-velocity ad creative testing pipeline, producing five distinct cinematic video concepts weekly to prevent dynamic ad fatigue.'
    ],
    funnelChanges: [
      'Optimized the homepage and key product pages to load instantly on dynamic mobile connections.',
      'Integrated quick-pay options (Apple Pay, Google Pay) to simplify the final checkout steps.',
      'Established broad targeting parameters on Meta Ads, using compelling visual creative hooks to handle audience selection automatically.'
    ],
    outcomes: [
      'E-commerce conversion rates climbed from 1.5% to a stable 3.8% across channels.',
      'Attributed ROAS increased to 4.6x, enabling the brand to scale advertising budgets sustainably.',
      'Achieved a 29% increase in average cart value (AOV) through highly relevant pre-purchase product offers.'
    ]
  },
  {
    id: 'verdant-solar',
    title: 'Scale Meta & Google Search Optimization for Clean Energy Solar',
    clientName: 'Verdant Solar',
    industry: 'Clean Energy & Solar Providers',
    scope: ['Google PPC Advertising', 'Meta Ads', 'Lead Generation Funnels', 'SEO'],
    metrics: [
      { label: 'Qualified Solar Lead Increase', value: '+140%' },
      { label: 'Lead-to-Appointment Rate', value: '64%' },
      { label: 'Customer Acquisition Cost Shift', value: '-35%' },
      { label: 'Organic Search Traffic Growth', value: '+180%' }
    ],
    context: 'Verdant Solar provides premium residential solar and battery installations in Canada & the US. Their primary challenge was the high cost of getting local leads through traditional forms, which yielded a high rate of renters and low-credit inquiries.',
    growthGaps: [
      'A low lead-to-booked-consultation rate (sub-10%) due to sorting through unqualified registrants lacking homeownership or credit requirements.',
      'Overly generic paid social ads that focused heavily on standard tax incentives, failing to convey the premium value of the equipment.',
      'High reliance on paid advertising, leaving them vulnerable to rising search competition and seasonal cost fluctuations.'
    ],
    strategyImplemented: [
      'Created a comprehensive, interactive property assessment questionnaire that verified homeownership, roof orientation, electricity usage, and credit viability.',
      'Refocused premium visual ad campaigns around long-term energy independence and clean hardware style, attracting high-end property owners.',
      'Implemented a targeted local SEO plan, securing high-authority placements to increase search presence in critical regional markets.'
    ],
    funnelChanges: [
      'Introduced a highly engaging, structured multi-step qualification process that filtered out unqualified renters.',
      'Integrated live booking systems directly into the final step of the qualification process, letting qualified leads schedule calls immediately.',
      'Developed optimized, speed-focused landing pages detailing system performance, real warranties, and precise financial projection calculators.'
    ],
    outcomes: [
      'Inbound leads meeting essential credit and ownership requirements increased by 140%.',
      'The booking rate climbed to 64%, helping their sales team focus on premium, ready-to-buy homeowners.',
      'Reduced overall customer acquisition costs by 35% through combined chemical paid search and organic search growth.'
    ]
  }
];

export const INSIGHTS_DATA: InsightArticle[] = [
  {
    id: 'growth-systems-vs-simple-opt',
    title: 'Why Your Ad Spend is Wasted: Growth Systems vs. Simple Optimization',
    category: 'Strategy & Leadership',
    readTime: '6 min read',
    publishedAt: 'May 14, 2026',
    author: { name: 'Elias Thorne', role: 'Head of Growth Systems' },
    summary: 'Discover why standard agency retainers fail and how building an connected, automated customer acquisition system is the only way for premium brands to scale profitably.',
    contentMarkdown: `Many established mid-sized businesses find themselves trapped in a frustrating cycle of diminishing returns. They watch their customer acquisition costs steadily climb, while their agencies blame changing platform algorithms and request more budget.

This disconnect happens because standard approaches rely on **isolated optimizations** rather than **interconnected growth systems**.

### The Core Problem with Isolated Optimizations

Most marketing agencies operate in silos. Your search manager focuses solely on search impression share, your social designer optimizes for cost-per-click, and your web developer works on vanity page metrics. 

None of these individual metrics drive direct business growth.

When your paid traffic is disconnected from your landing experience, and your landing pages lack clear qualification structures, you end up with:
* **Attribution Blindness**: Relying on duplicate platform metrics that present an unrealistic view of performance.
* **Low-Intent Inquiries**: High lead volumes that clog your sales pipelines with unqualified contacts.
* **Creative Burnout**: Ad creative that fatigues within weeks because targeting is too narrow.

---

### The Alternative: The Growth System Blueprint

A real growth system coordinates every touchpoint along the customer journey, from the first ad scroll to the final sales interaction, as a single cohesive machine.

\`\`\`
[ High-Intent Paid Traffic ]
            │
            ▼
[ Fully-Qualified Landing Funnel ] ──(Unqualified filtered out)
            │
            ▼
[ Automated CRM Lead Routing ] ──(Contacted within 5 mins)
            │
            ▼
[ Predictable Sales & Brand Scale ]
\`\`\`

Here is how we build this integrated flow at The Mark Labs:

#### 1. Broad Algorithmic Match Targeting
Instead of trying to outsmart platform algorithms with narrow, overly restrictive audience parameters, we transition to broad targeting. We leverage high-production-value visual assets to let key messaging find the target customer.

#### 2. Frictionless Lead Qualification
We swap out standard long contact sheets with engaging, multi-step qualification flows. We gather critical data points—such as budget, timing, and current setups—systematically, ensuring our customers’ sales teams focus only on premium, ready-to-buy leads.

#### 3. Real-Time CRM Offline Feedback Loops
By feeding verified CRM offline close metrics back into Google & Meta ad accounts, we train bidding algorithms to optimize for real margin and high-value customers, rather than simple click totals.

### Summary: Stop Optimizing, Start Building

Scaling your business doesn't require doubling your ad budgets; it requires connecting your touchpoints. When your ads, visual experiences, and CRM systems operate together, you build a sustainable growth machine.`
  },
  {
    id: 'anatomy-of-10m-funnel',
    title: 'The Anatomy of a $10M Lead Capture Funnel: High-Intent Landing Pages Explained',
    category: 'Conversion Rate Optimization',
    readTime: '7 min read',
    publishedAt: 'April 28, 2026',
    author: { name: 'Sienna Sterling', role: 'Director of Conversions' },
    summary: 'A deep dive into the design choices, psychological triggers, and technical optimizations required to build an inquiry flow that captures premium commercial prospects.',
    contentMarkdown: `Driving paid traffic to a general corporate homepage is the quickest way to waste your marketing budget. 

Your homepage is built to inform. A high-converting **landing funnel** is built to direct action.

To capture high-value enterprise and mid-market deals, your digital experiences must be quick, single-focused, and highly relevant. Here is how we design $10M+ lead capture funnels.

---

### Visual Foundations: Space, Structure, and Trust

Before a user reads a word of your ad copy, they make a subconscious assessment of your brand's credibility. Poor vertical alignments, low-contrast text elements, and boilerplate stock images destroy trust in milliseconds.

#### 1. Establish Solid Typographic Hierarchy
We combine high-end editorial display fonts with modern, highly legible sans-serif typefaces. Generous line-heights and intentional letter-spacing keep the reader's focus locked on your value benefits.

#### 2. Embrace Strategic Negative Space
Clutter causes cognitive fatigue. Clean layout lines, wide borders, and ample breathing room guide the user's eye and make your primary message more impactful.

#### 3. Focus on Responsive Performance
A page that loads slowly is a page that loses customers. We build our projects on modern systems to ensure lightning-fast render speeds across all mobile connections.

---

### The Qualified Conversational Flow

Rather than presenting visitors with an intimidating wall of direct questions, we design interactive, step-by-step qualification flows.

\`\`\`
[ Step 1: Low-Friction Question ] ── "What is your primary commercial goal?"
            │
            ▼
[ Step 2: Strategic Qualification ] ── "What is your current monthly budget?"
            │
            ▼
[ Step 3: Actionable Inquire ] ── "Where should we send your custom roadmap?"
\`\`\`

This structural layout leverages the psychological rule of **gradual commitment**:
1. **Low-Friction Start**: Ask simple, low-effort questions first to establish user interaction.
2. **Key Qualification**: Gather useful, strategic context points once momentum is established.
3. **Incentivized Completion**: Deliver a clear, value-driven reward to complete the qualification cycle.

### Conclusion

A high-converting landing experience is not about fancy tricks; it is about providing a fast, clear, and reassuring journey. By valuing your audience's time and making the progression effortless, you consistently attract the premium deals your business deserves.`
  },
  {
    id: 'conversion-strategy-established',
    title: 'Conversion Strategy for Established Brands: The 1% Incremental Gains Rule',
    category: 'Growth & Scaling',
    readTime: '5 min read',
    publishedAt: 'April 10, 2026',
    author: { name: 'Julian Vance', role: 'Chief Strategy Officer' },
    summary: 'Why searching for massive marketing breakthroughs is holding you back, and how tracking incremental 1% improvements across your conversion funnel can yield compounding scale.',
    contentMarkdown: `When companies grow to 8 and 9 figures, their leaders often search for dramatic marketing innovations to drive next-level scale. They look of major brand relaunches or entirely new acquisition channels.

However, the secret to sustainable long-term scale lies in **incremental optimizations**.

By focusing on minor, continuous improvements across your conversion funnel, you activate a powerful compounding effect that drives major revenue growth.

---

### The Compounding Power of Small Adjustments

If you improve each phase of your customer acquisition funnel—your ad click-through rate, your lander conversion rate, and your sales close rate—by just 1% each month, the cumulative impact is transformative.

| Funnel Touchpoint | Current Metric | After Strategic 1% Incremental Adjustments | Overall Impact |
| :--- | :--- | :--- | :--- |
| **Paid Traffic Click Share** | 1.8% | 2.5% | More target prospects entering the funnel |
| **Landing Capture Rate** | 2.2% | 3.1% | Higher qualified lead volume |
| **Sales Reservation Close** | 18% | 22% | More closed deals |
| **Unified System Outcome** | **Baseline Unit Scale** | **+70% Compound Growth Volume** | **Near-doubled revenue efficiency** |

By optimizing the customer journey step-by-step, you boost your commercial return with zero increase in primary ad budgets.

---

### Three Crucial Tasks for Growth Leaders

To apply this compounding gains strategy to your business, focus on three key areas:

#### 1. Conduct Rigorous Technical Assessments
Analyze actual visitor interaction data using heatmap tools and session recordings. Look for where users stall, scroll past key points, or abandon progress, and address these friction areas immediately.

#### 2. Run Consistent, Hypothesis-Driven Tests
Avoid making website updates based on subjective opinions. Formulate structured hypotheses (e.g. *"Adding social validation icons under the main headline will increase qualified submissions"*), test them systematically, and let actual conversion data validate the change.

#### 3. Focus on High-Value Customer Retaining
Work to increase your average cart value (AOV) and customer lifetime value (LTV). Simple structural optimizations like highly relevant pre-purchase upsells and structured post-purchase onboarding loops drive substantial profit gains with zero additional acquisition costs.

### Summary

Scaling an established brand is not about finding a silver bullet. It's about committing to a continuous process of strategic improvement. When you optimize your conversion metrics systematically, you build an incredibly efficient and compounding growth engine.`
  }
];
