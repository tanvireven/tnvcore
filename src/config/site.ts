import { contactEmail } from '@/config/contact';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  examples: string[];
  accentGradient: string;
  featured?: boolean;
  iconName: 'Workflow' | 'UserCheck' | 'Database' | 'BarChart3';
}

export interface ProblemItem {
  title: string;
  metricTag: string;
  description: string;
  resolution: string;
  accentColor: 'violet' | 'cyan' | 'magenta';
  iconName: 'Clock' | 'Unplug' | 'FileSpreadsheet';
}

export interface UseCaseItem {
  audience: string;
  tag: string;
  summary: string;
  process: string;
  outcome: string;
  accentGradient: string;
  liveModules: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  accent: string;
}

export interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  summary: string;
  systemAction: string;
  humanOversight: string;
  sampleOutput: string;
  colorHex: string;
}

export interface DifferentiatorItem {
  title: string;
  subtitle: string;
  description: string;
  iconName: 'ShieldCheck' | 'FileCheck2' | 'Wrench' | 'Activity';
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  billingPeriod: string;
  description: string;
  deliverables: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  name: 'TNVCore',
  tagline: 'Make Your Business Flow.',
  supportingStatement:
    'We combine AI automation and reliable virtual assistance to eliminate repetitive work, streamline operations, and help growing businesses move faster.',
  seo: {
    title: 'TNVCore | AI Automation & Intelligent Operations',
    description:
      'TNVCore helps growing businesses streamline operations with AI workflow automation, managed virtual assistance, CRM support, and automated reporting.',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://tnvcore.example.com',
  },
  integrations: {
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '',
    contactEmail,
    socialLinks: [] as { platform: string; url: string }[],
  },
  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Workflows', href: '#workflow-demo' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
  hero: {
    eyebrow: 'AI AUTOMATION · INTELLIGENT OPERATIONS',
    headlinePrefix: 'Make Your',
    headlineHighlight: 'Business Flow.',
    supportingParagraph:
      'We combine AI automation and reliable virtual assistance to eliminate repetitive work, streamline operations, and help growing businesses move faster.',
    primaryCta: "Let's Automate Your Workflow",
    secondaryCta: 'Explore Our Solutions',
    trustStatements: [
      'Human-supervised AI',
      'Practical automation',
      'Built around your workflow',
    ],
  },
  problems: {
    headline: 'Still Drowning in Repetitive Work?',
    subheadline:
      'High-potential teams lose momentum when operations rely on manual copy-pasting, siloed apps, and fragmented spreadsheets.',
    items: [
      {
        title: 'Manual administrative work',
        metricTag: 'Operational Drag',
        description:
          'Repetitive data entry, spreadsheet updates, and task coordination consume valuable time across every week.',
        resolution:
          'Replaced with automated triggers and accountable virtual assistant execution.',
        accentColor: 'violet',
        iconName: 'Clock',
      },
      {
        title: 'Disconnected business tools',
        metricTag: 'Siloed Systems',
        description:
          'Information gets lost between web forms, email threads, CRM pipelines, and project trackers.',
        resolution:
          'Unified through resilient API and webhook bridges tailored to your current stack.',
        accentColor: 'cyan',
        iconName: 'Unplug',
      },
      {
        title: 'Time-consuming reporting',
        metricTag: 'Delayed Visibility',
        description:
          'Teams spend too much time collecting and cleaning data instead of understanding business performance.',
        resolution:
          'Transformed into automated KPI pipelines with human quality verification.',
        accentColor: 'magenta',
        iconName: 'FileSpreadsheet',
      },
    ] satisfies ProblemItem[],
  },
  services: {
    headline: 'Intelligence Meets Execution.',
    subheadline:
      'An integrated system of AI-powered workflows and human-supervised operations designed around your existing software.',
    items: [
      {
        id: 'ai-workflow-automation',
        title: 'AI Workflow Automation',
        badge: 'Autonomous Pipelines',
        description:
          'Connect your existing applications and automate repetitive business processes with reliable, monitored workflows.',
        examples: [
          'Form-to-CRM automation',
          'Cross-app data synchronization',
          'Automated task routing & alerts',
          'AI-assisted classification & triage',
          'Real-time exception notifications',
        ],
        accentGradient: 'from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]',
        featured: true,
        iconName: 'Workflow',
      },
      {
        id: 'managed-virtual-assistance',
        title: 'Managed Virtual Assistance',
        badge: 'Human-in-the-Loop',
        description:
          'Get dependable operational support for recurring administrative tasks, with clear processes and accountable delivery.',
        examples: [
          'Data entry and structured cleanup',
          'Inbox and task organization',
          'Document & SOP preparation',
          'Research and information management',
        ],
        accentGradient: 'from-[#22D3EE] to-[#3B82F6]',
        featured: false,
        iconName: 'UserCheck',
      },
      {
        id: 'crm-and-lead-operations',
        title: 'CRM and Lead Operations',
        badge: 'Pipeline Precision',
        description:
          'Keep customer information organized and help your team manage leads and follow-ups more consistently.',
        examples: [
          'Continuous CRM hygiene & deduplication',
          'Lead list enrichment & organization',
          'Automated follow-up task creation',
          'Pipeline stage & activity tracking',
        ],
        accentGradient: 'from-[#EC4899] to-[#8B5CF6]',
        featured: false,
        iconName: 'Database',
      },
      {
        id: 'reporting-and-bi',
        title: 'Reporting and Business Intelligence',
        badge: 'Decision Clarity',
        description:
          'Turn spreadsheets and operational data into clear reports that support better decisions.',
        examples: [
          'Excel & Google Sheets automation',
          'Executive KPI dashboards',
          'Recurring weekly performance digests',
          'Data validation & AI report summaries',
        ],
        accentGradient: 'from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]',
        featured: true,
        iconName: 'BarChart3',
      },
    ] satisfies ServiceItem[],
  },
  workflowDemo: {
    headline: 'From Busywork to Intelligent Workflows.',
    subheadline:
      'Watch how an incoming lead travels through an automated, human-supervised operational pipeline.',
    disclaimer:
      'Illustrative workflow demonstration. Actual integrations and automation scope are configured around your existing software stack.',
    stages: [
      {
        id: 'website-form',
        step: '01',
        label: 'Website Form',
        summary: 'Inbound lead payload captured immediately from your web form.',
        systemAction:
          'Webhook listener captures contact fields, company domain, service interest, and timestamp.',
        humanOversight:
          'Schema validation rules maintained to block malformed or spam payloads.',
        sampleOutput:
          '{ "event": "lead.captured", "company": "Northstar Digital", "status": "queued" }',
        colorHex: '#22D3EE',
      },
      {
        id: 'ai-processing',
        step: '02',
        label: 'AI Processing',
        summary: 'Data is validated, standardized, deduplicated, and categorized.',
        systemAction:
          'Normalizes fields, checks existing CRM records for duplicates, and extracts intent tags.',
        humanOversight:
          'Edge-case or ambiguous submissions route to a managed specialist review queue.',
        sampleOutput:
          '{ "validation": "passed", "intent": "retainer_inquiry", "confidence": "verified" }',
        colorHex: '#8B5CF6',
      },
      {
        id: 'crm-update',
        step: '03',
        label: 'CRM Update',
        summary: 'Clean contact and deal records sync directly into your CRM.',
        systemAction:
          'Creates or updates Contact and Deal objects with standardized pipeline stage and source attribution.',
        humanOversight:
          'Weekly CRM audit ensures custom properties and notes remain clean.',
        sampleOutput:
          '{ "crm_sync": "completed", "stage": "Qualified Discovery", "owner_assigned": true }',
        colorHex: '#3B82F6',
      },
      {
        id: 'task-creation',
        step: '04',
        label: 'Task Creation',
        summary: 'Actionable follow-up tasks and context briefs are assigned automatically.',
        systemAction:
          'Generates a prioritized follow-up task in your workspace with full lead context.',
        humanOversight:
          'Assigned VA prepares client background brief or scheduling coordination.',
        sampleOutput:
          '{ "task": "Send discovery calendar brief", "sla_window": "4h", "va_prep": "ready" }',
        colorHex: '#EC4899',
      },
      {
        id: 'reporting',
        step: '05',
        label: 'Reporting',
        summary: 'Pipeline velocity and task completion roll into your weekly KPI view.',
        systemAction:
          'Aggregates inquiry volume, response speed, and stage progression into live dashboards.',
        humanOversight:
          'Operations specialist verifies report accuracy before weekly distribution.',
        sampleOutput:
          '{ "weekly_leads": 24, "unassigned_records": 0, "report_status": "verified" }',
        colorHex: '#22D3EE',
      },
    ] satisfies WorkflowStage[],
  },
  useCases: {
    headline: 'Built for Businesses Ready to Move Faster.',
    subheadline:
      'Designed for international B2B teams across the US, UK, Canada, and Australia.',
    items: [
      {
        audience: 'Marketing Agencies',
        tag: 'Agency Operations',
        summary:
          'Automate recurring client reports, organize leads, maintain CRM records, and streamline internal workflows.',
        process:
          'Lead capture forms sync directly into your CRM while campaign spreadsheets automatically compile into verified client reporting views.',
        outcome:
          'Account managers reclaim hours spent on manual spreadsheet assembly and focus on client strategy.',
        accentGradient: 'from-[#8B5CF6] to-[#22D3EE]',
        liveModules: ['Client Report Automation', 'Lead Routing', 'CRM Hygiene'],
      },
      {
        audience: 'Consultants and Service Firms',
        tag: 'Advisory & Professional Services',
        summary:
          'Standardize client onboarding, organize documents, manage follow-ups, and simplify recurring administrative work.',
        process:
          'Signed proposals automatically provision client folders, onboarding checklists, and follow-up reminders backed by human document prep.',
        outcome:
          'Every client experiences a fast, polished onboarding flow without administrative bottlenecks.',
        accentGradient: 'from-[#3B82F6] to-[#EC4899]',
        liveModules: ['Onboarding Pipelines', 'Document Ops', 'Follow-Up SLAs'],
      },
      {
        audience: 'Growing Small Businesses',
        tag: 'Scaling Teams',
        summary:
          'Reduce manual data handling, coordinate routine tasks, and improve visibility into business performance.',
        process:
          'Fragile copy-paste routines across email and spreadsheets are replaced with monitored integrations and weekly KPI scorecards.',
        outcome:
          'Leadership gets clear operational visibility without adding full-time internal overhead prematurely.',
        accentGradient: 'from-[#22D3EE] to-[#8B5CF6]',
        liveModules: ['Spreadsheet Sync', 'Managed VA Support', 'Weekly KPI Digest'],
      },
    ] satisfies UseCaseItem[],
  },
  process: {
    headline: 'Simple to Start. Powerful Over Time.',
    subheadline:
      'A structured four-stage progression from bottleneck discovery to continuous optimization.',
    steps: [
      {
        stepNumber: '01',
        title: 'Discover',
        description:
          'We map your current workflows, software stack, business goals, and highest-friction manual bottlenecks.',
        accent: '#22D3EE',
      },
      {
        stepNumber: '02',
        title: 'Design',
        description:
          'We define the exact scope, architect the automation logic, and establish clear human review checkpoints.',
        accent: '#3B82F6',
      },
      {
        stepNumber: '03',
        title: 'Implement',
        description:
          'We build and connect the workflows, test edge cases, document SOPs, and train human support loops.',
        accent: '#8B5CF6',
      },
      {
        stepNumber: '04',
        title: 'Optimize',
        description:
          'We monitor live executions, resolve exceptions, and refine your workflows as your operational needs evolve.',
        accent: '#EC4899',
      },
    ] satisfies ProcessStep[],
  },
  whyTnvCore: {
    headline: 'Automation With a Human Core.',
    subheadline:
      'Brittle scripts break when business reality shifts. We pair intelligent automation with accountable human judgment.',
    items: [
      {
        title: 'Human oversight',
        subtitle: 'Supervised Execution',
        description:
          'Automation accelerates your team while trained specialists handle edge cases, quality checks, and nuanced judgment.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Clear deliverables',
        subtitle: 'Transparent Scope',
        description:
          'Every workflow sprint and monthly retainer is backed by documented SOPs, clear boundaries, and measurable outputs.',
        iconName: 'FileCheck2',
      },
      {
        title: 'Reliable workflows',
        subtitle: 'Built Around Your Stack',
        description:
          'We integrate directly with your existing CRM, spreadsheets, and workspace tools rather than forcing a platform migration.',
        iconName: 'Wrench',
      },
      {
        title: 'Ongoing support',
        subtitle: 'Active Maintenance',
        description:
          'Continuous monitoring, error alerts, manual fallback procedures, and iterative improvements within your agreed scope.',
        iconName: 'Activity',
      },
    ] satisfies DifferentiatorItem[],
  },
  pricing: {
    headline: 'Choose Your Starting Point.',
    subheadline:
      'Begin with a focused automation pilot or launch directly into recurring managed operations.',
    tiers: [
      {
        id: 'workflow-sprint',
        name: 'Workflow Sprint',
        price: '$199',
        billingPeriod: 'Starting at $199 one-time',
        description:
          'One small, clearly scoped automation workflow, testing, documentation, and handover.',
        deliverables: [
          'Single workflow discovery & architecture',
          'Integration across your existing tools',
          'Edge-case testing & error notifications',
          'Complete documentation & handover',
        ],
        highlighted: false,
      },
      {
        id: 'managed-operations',
        name: 'Managed Operations',
        price: '$349',
        billingPeriod: 'Starting at $349/month',
        description:
          'Recurring VA support, CRM and spreadsheet maintenance, and agreed reporting deliverables.',
        deliverables: [
          'Dedicated recurring virtual assistant support',
          'Ongoing CRM hygiene & lead data maintenance',
          'Spreadsheet & operational tracker updates',
          'Agreed weekly or monthly KPI reporting',
        ],
        highlighted: true,
        badge: 'Most Popular Starting Point',
      },
      {
        id: 'growth-operations',
        name: 'Growth Operations',
        price: '$699',
        billingPeriod: 'Starting at $699/month',
        description:
          'Higher-volume managed support, multiple recurring reporting tasks, and monitoring of agreed workflows.',
        deliverables: [
          'Expanded managed administrative capacity',
          'Multi-source reporting & data validation',
          'Active monitoring of agreed automations',
          'Exception handling & iterative refinements',
        ],
        highlighted: false,
      },
    ] satisfies PricingTier[],
    disclaimer:
      'Final pricing depends on workload, integrations, support requirements, and implementation complexity. Third-party software fees and major additional builds may be quoted separately.',
    ctaLabel: 'Discuss Your Requirements',
  },
  faq: {
    headline: 'Frequently Asked Questions',
    items: [
      {
        id: 'faq-1',
        question: 'What types of businesses do you work with?',
        answer:
          'We focus on small agencies, consultants, and growing service businesses that want to streamline recurring operational work.',
      },
      {
        id: 'faq-2',
        question: 'Do we need to replace our current software?',
        answer:
          'Usually not. We aim to work with your existing tools when practical and appropriate.',
      },
      {
        id: 'faq-3',
        question: 'Can you provide both virtual assistants and automation?',
        answer:
          'Yes. The service model combines human operational support with automation where it improves reliability and efficiency.',
      },
      {
        id: 'faq-4',
        question: 'How do you handle sensitive business data?',
        answer:
          'We use agreed access controls, limit data access to what is necessary, and use AI services only with appropriate authorization and privacy safeguards.',
      },
      {
        id: 'faq-5',
        question: 'How long does implementation take?',
        answer:
          'Small workflows may take days, while more complex projects require discovery, testing, and a mutually agreed delivery timeline.',
      },
      {
        id: 'faq-6',
        question: 'Can we start with one small project?',
        answer:
          'Yes. A defined pilot is a practical way to evaluate fit before committing to recurring services.',
      },
      {
        id: 'faq-7',
        question: 'What happens when an automation fails?',
        answer:
          'The response depends on the workflow. Agreed implementations should include suitable error handling, alerts, manual fallback procedures, and maintenance responsibilities.',
      },
    ] satisfies FAQItem[],
  },
  finalCta: {
    headline: 'Your Next Workflow Could Run Itself.',
    supportingCopy:
      "Let's identify the repetitive work slowing your business down and build a smarter way to handle it.",
    primaryCta: 'Start a Conversation',
    secondaryCta: 'Explore Packages',
  },
} as const;