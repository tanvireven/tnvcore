export type Lang = 'en' | 'bn';

export const LANGUAGE_COOKIE = 'tnvcore_lang';

export interface BannerSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  accentGradient: string;
}

export interface LocalizedService {
  id: 'ai-workflow-automation' | 'healthcare-web-suite' | 'custom-enterprise-saas';
  badge: string;
  title: string;
  description: string;
  examples: string[];
  accentGradient: string;
  featured?: boolean;
}

export interface LocalizedPricingTier {
  id: string;
  name: string;
  setupFee: string;
  monthlyFee: string;
  description: string;
  deliverables: string[];
  highlighted?: boolean;
  badge?: string;
}

export const translations = {
  en: {
    nav: {
      services: 'Services',
      workflows: 'Workflows',
      solutions: 'Solutions',
      howItWorks: 'How It Works',
      pricing: 'Pricing',
      contact: 'Contact',
      cta: 'Book a Discovery Call',
    },
    hero: {
      eyebrow: 'AI AUTOMATION · HEALTHCARE WEB · KPI DASHBOARDS',
      headlinePrefix: 'Make Your',
      headlineHighlight: 'Business Flow.',
      supportingParagraph:
        'TNVCore builds AI workflow automation, real-time KPI dashboards, full-stack web portals, and clinic management suites for international B2B clients and growing enterprises.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore Solutions',
      trustStatements: [
        'Full-Stack Next.js & Python',
        'AI + Human-Supervised Delivery',
        'RBAC & AES-256 Security',
      ],
    },
    banners: [
      {
        id: 'en-slide-1',
        badge: 'INTERNATIONAL B2B · CUSTOM AUTOMATION',
        title: 'AI Workflows & Real-Time Financial KPI Dashboards',
        description:
          'Connect your CRM, spreadsheets, and POS systems into automated pipelines with zero manual data entry.',
        ctaLabel: 'View B2B Packages',
        ctaHref: '#pricing',
        accentGradient: 'from-[#536A8A] via-[#526F8D] to-[#287E83]',
      },
      {
        id: 'en-slide-2',
        badge: 'HEALTHCARE WEB SUITE',
        title: 'Modern Clinic & Diagnostic Center Management',
        description:
          'Online appointment booking, digital prescriptions, and instant WhatsApp/Email PDF lab report delivery.',
        ctaLabel: 'Explore Healthcare Suite',
        ctaHref: '#services',
        accentGradient: 'from-[#287E83] via-[#526F8D] to-[#536A8A]',
      },
      {
        id: 'en-slide-3',
        badge: 'CUSTOM ENTERPRISE WEB & SAAS',
        title: 'Role-Based Web Portals & Custom ERP Systems',
        description:
          'Scalable Next.js and Python applications with RBAC permissions, audit logs, and payment gateway integrations.',
        ctaLabel: 'Discuss Your Architecture',
        ctaHref: '#contact',
        accentGradient: 'from-[#2563EB] via-[#536A8A] to-[#287E83]',
      },
    ] satisfies BannerSlide[],
    services: [
      {
        id: 'ai-workflow-automation',
        badge: 'Global B2B & SMEs',
        title: 'AI Workflow Automation & KPI Dashboards',
        description:
          'End-to-end automated data pipelines, real-time financial KPI dashboards, B2B lead scoring, and 24/7 multilingual AI support agents.',
        examples: [
          'Automated Sales, Cash Flow & P&L KPI Dashboards',
          'B2B Lead Scoring & CRM Pipeline Automation',
          '24/7 AI Support & Sales Agents (English, Bangla, Banglish)',
          'E-commerce Order, Inventory & Courier Automation',
        ],
        accentGradient: 'from-[#536A8A] via-[#526F8D] to-[#287E83]',
        featured: true,
      },
      {
        id: 'healthcare-web-suite',
        badge: 'Clinics & Diagnostics',
        title: 'Healthcare Web Suite',
        description:
          'A complete cloud web application for hospitals, private clinics, and diagnostic centers to eliminate manual paperwork.',
        examples: [
          'Online Patient Serial Booking & Digital Medical History',
          'Fast Digital Prescription Generator for Doctors',
          'Auto PDF Lab Report Delivery via WhatsApp & Email',
          'Real-Time Billing, Doctor Commissions & Pharmacy Stock',
        ],
        accentGradient: 'from-[#287E83] to-[#526F8D]',
        featured: true,
      },
      {
        id: 'custom-enterprise-saas',
        badge: 'Full-Stack Engineering',
        title: 'Custom Enterprise Web & SaaS',
        description:
          'Tailored web portals and internal ERPs built with Next.js, Python, and strict Role-Based Access Control (RBAC).',
        examples: [
          'Role-Based Access Control (RBAC) & Audit Logging',
          'Custom Client & Operations Web Portals',
          'Payment Gateway & Third-Party API Integrations',
          'AES-256 & TLS 1.3 Encrypted Cloud Architecture',
        ],
        accentGradient: 'from-[#2563EB] to-[#536A8A]',
        featured: false,
      },
    ] satisfies LocalizedService[],
    pricing: {
      headline: 'Transparent B2B Engagement Models.',
      subheadline:
        'Scoped for international B2B agencies, service firms, and growing businesses.',
      tiers: [
        {
          id: 'foreign-custom-project',
          name: 'Custom B2B Automation Project',
          setupFee: '$1,125 one-time',
          monthlyFee: 'Project-based delivery',
          description:
            'Full-stack AI workflow automation, custom KPI dashboard, or CRM data pipeline built around your existing tools.',
          deliverables: [
            'End-to-end workflow discovery & architecture',
            'Automated data pipelines & KPI dashboard setup',
            'CRM, spreadsheet & webhook integrations',
            'Edge-case testing, documentation & handover',
          ],
          highlighted: false,
        },
        {
          id: 'foreign-monthly-retainer',
          name: 'Managed B2B Retainer',
          setupFee: 'No setup fee',
          monthlyFee: '$333 / month',
          description:
            'Ongoing workflow monitoring, recurring KPI reporting, CRM hygiene, and continuous automation improvements.',
          deliverables: [
            'Active monitoring of agreed workflows & pipelines',
            'Weekly & monthly executive KPI reporting',
            'CRM maintenance & lead operations support',
            'Priority exception handling & iterative updates',
          ],
          highlighted: true,
          badge: 'Recommended Retainer',
        },
      ] satisfies LocalizedPricingTier[],
    },
  },
  bn: {
    nav: {
      services: 'সার্ভিসসমূহ',
      workflows: 'ওয়ার্কফ্লো',
      solutions: 'সলিউশন',
      howItWorks: 'কাজের প্রক্রিয়া',
      pricing: 'প্যাকেজ ও মূল্য',
      contact: 'যোগাযোগ',
      cta: 'ফ্রি ডেমো বুক করুন',
    },
    hero: {
      eyebrow: 'এআই অটোমেশন · হেলথকেয়ার ওয়েব স্যুট · KPI ড্যাশবোর্ড',
      headlinePrefix: 'আপনার ব্যবসাকে করুন',
      headlineHighlight: 'স্বয়ংক্রিয় ও গতিশীল।',
      supportingParagraph:
        'TNVCore হাসপাতাল ও ক্লিনিক ম্যানেজমেন্ট সফটওয়্যার, ২৪/৭ বাংলা ও Banglish এআই সেলস এজেন্ট এবং রিয়েল-টাইম KPI ড্যাশবোর্ড তৈরি করে।',
      primaryCta: 'ডেমো দেখুন / যোগাযোগ করুন',
      secondaryCta: 'আমাদের সেবাসমূহ',
      trustStatements: [
        'বাংলা, ইংরেজি ও Banglish এআই',
        'হোয়াটসঅ্যাপে অটো ল্যাব রিপোর্ট',
        'নিরাপদ ও সাশ্রয়ী ক্লাউড সিস্টেম',
      ],
    },
    banners: [
      {
        id: 'bn-slide-1',
        badge: 'হেলথকেয়ার ওয়েব স্যুট · ক্লিনিক ও ডায়াগনস্টিক',
        title: 'ডিজিটাল প্রেসক্রিপশন ও হোয়াটসঅ্যাপে অটো ল্যাব রিপোর্ট',
        description:
          'অনলাইন সিরিয়াল বুকিং, ডাক্তারদের প্রেসক্রিপশন জেনারেটর, ফার্মেসি স্টক এবং অটোমেটিক PDF ল্যাব রিপোর্ট ডেলিভারি।',
        ctaLabel: 'হেলথকেয়ার প্যাকেজ দেখুন',
        ctaHref: '#pricing',
        accentGradient: 'from-[#287E83] via-[#526F8D] to-[#536A8A]',
      },
      {
        id: 'bn-slide-2',
        badge: 'স্টার্টার এআই · এফ-কমার্স ও শপ',
        title: '২৪/৭ বাংলা ও Banglish এআই কাস্টমার সাপোর্ট এজেন্ট',
        description:
          'ফেসবুক পেজ, ওয়েবসাইট ও হোয়াটসঅ্যাপে ক্রেতার প্রশ্নের তাৎক্ষণিক উত্তর, অটো অর্ডার কনফার্ম ও কুরিয়ার বুকিং।',
        ctaLabel: 'মাত্র ২,০০০ টাকা/মাস থেকে',
        ctaHref: '#pricing',
        accentGradient: 'from-[#536A8A] via-[#526F8D] to-[#287E83]',
      },
      {
        id: 'bn-slide-3',
        badge: 'রিয়েল-টাইম KPI ড্যাশবোর্ড ও ইআরপি',
        title: 'ম্যানুয়াল খাতা-কলম ছাড়াই বিক্রয় ও লাভ-ক্ষতির হিসাব',
        description:
          'দৈনিক, সাপ্তাহিক ও মাসিক বিক্রয়, নগদ প্রবাহ এবং ব্যবসার সম্পূর্ণ রিপোর্ট দেখুন একটি আধুনিক ড্যাশবোর্ডে।',
        ctaLabel: 'আমাদের সাথে কথা বলুন',
        ctaHref: '#contact',
        accentGradient: 'from-[#2563EB] via-[#536A8A] to-[#287E83]',
      },
    ] satisfies BannerSlide[],
    services: [
      {
        id: 'healthcare-web-suite',
        badge: 'হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক',
        title: 'হেলথকেয়ার ওয়েব স্যুট (Healthcare Web Suite)',
        description:
          'জেলা ও উপজেলা পর্যায়ের হাসপাতাল, প্রাইভেট ক্লিনিক এবং ডায়াগনস্টিক সেন্টারের জন্য সাশ্রয়ী ও আধুনিক ওয়েব সফটওয়্যার।',
        examples: [
          'অনলাইন সিরিয়াল বুকিং ও রোগীর ডিজিটাল প্রোফাইল',
          'ডাক্তারদের জন্য দ্রুত ডিজিটাল প্রেসক্রিপশন জেনারেটর',
          'রিপোর্ট তৈরি হওয়া মাত্রই হোয়াটসঅ্যাপ ও ইমেইলে PDF ডেলিভারি',
          'দৈনিক টেস্টের আয়, ডাক্তার কমিশন ও ফার্মেসি স্টক হিসাব',
        ],
        accentGradient: 'from-[#287E83] to-[#526F8D]',
        featured: true,
      },
      {
        id: 'ai-workflow-automation',
        badge: 'এফ-কমার্স, SME ও বিজনেস',
        title: 'AI ওয়ার্কফ্লো অটোমেশন ও KPI ড্যাশবোর্ড',
        description:
          'বাংলা, ইংরেজি ও Banglish ভাষায় ২৪/৭ এআই সেলস এজেন্ট, ই-কমার্স অটোমেশন এবং রিয়েল-টাইম বিজনেস ড্যাশবোর্ড।',
        examples: [
          'ফেসবুক, ওয়েবসাইট ও হোয়াটসঅ্যাপে ২৪/৭ এআই রিপ্লাই ও অর্ডার',
          'অটো ইনভেন্টরি আপডেট, ইনভয়েস ও কুরিয়ার বুকিং',
          'বিক্রয়, নগদ প্রবাহ ও লাভ-ক্ষতির রিয়েল-টাইম KPI ড্যাশবোর্ড',
          'B2B লিড স্কোরিং ও CRM ফলো-আপ অটোমেশন',
        ],
        accentGradient: 'from-[#536A8A] via-[#526F8D] to-[#287E83]',
        featured: true,
      },
      {
        id: 'custom-enterprise-saas',
        badge: 'কাস্টম সফটওয়্যার ও SaaS',
        title: 'কাস্টম এন্টারপ্রাইজ ওয়েব ও ERP',
        description:
          'উৎপাদনকারী প্রতিষ্ঠান, শিক্ষা প্রতিষ্ঠান ও সার্ভিস এজেন্সির জন্য রোল-বেজড (RBAC) আধুনিক ওয়েব অ্যাপ্লিকেশন।',
        examples: [
          'রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC) ও অডিট লগ',
          'কাস্টম ERP ও বিজনেস পোর্টাল ডেভেলপমেন্ট',
          'পেমেন্ট গেটওয়ে ও থার্ড-পার্টি API ইন্টিগ্রেশন',
          'AES-256 ও TLS 1.3 নিরাপদ ক্লাউড ব্যাকআপ',
        ],
        accentGradient: 'from-[#2563EB] to-[#536A8A]',
        featured: false,
      },
    ] satisfies LocalizedService[],
    pricing: {
      headline: 'বাংলাদেশের ব্যবসার জন্য সাশ্রয়ী প্যাকেজসমূহ',
      subheadline:
        'এফ-কমার্স, এসএমই এবং প্রাইভেট ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য স্বচ্ছ মূল্য কাঠামো।',
      tiers: [
        {
          id: 'starter-ai-bd',
          name: 'Starter AI (এফ-কমার্স ও শপ)',
          setupFee: 'সেটআপ ফি: ৳৫,০০০',
          monthlyFee: '৳২,০০০ / মাস',
          description:
            'ফেসবুক পেজ ও অনলাইন শপের জন্য ২৪/৭ বাংলা/Banglish এআই সেলস এজেন্ট এবং অটো অর্ডার কনফার্মেশন।',
          deliverables: [
            'ফেসবুক ও হোয়াটসঅ্যাপ ২৪/৭ বাংলা/Banglish এআই বট',
            'অটোমেটিক অর্ডার কালেকশন ও গুগল শিট লগিং',
            'ইনভয়েস তৈরি ও কুরিয়ার ট্র্যাকিং মেসেজ',
            'মাসিক টেকনিক্যাল সাপোর্ট ও মনিটরিং',
          ],
          highlighted: false,
        },
        {
          id: 'growth-automation-bd',
          name: 'Growth Automation (SME ও কোচিং)',
          setupFee: 'সেটআপ ফি: ৳১৫,০০০',
          monthlyFee: '৳৪,৫০০ / মাস',
          description:
            'মাঝারি ব্যবসা, কোচিং সেন্টার ও এজেন্সির জন্য পূর্ণাঙ্গ ওয়ার্কফ্লো অটোমেশন, সিআরএম এবং রিয়েল-টাইম KPI ড্যাশবোর্ড।',
          deliverables: [
            'মাল্টি-চ্যানেল এআই সাপোর্ট ও লিড ম্যানেজমেন্ট',
            'ইনভেন্টরি, বিলিং ও রিয়েল-টাইম KPI ড্যাশবোর্ড',
            'অটোমেটেড সাপ্তাহিক ও মাসিক বিজনেস রিপোর্ট',
            'ডেডিকেটেড সাপোর্ট ও ডেটা ব্যাকআপ',
          ],
          highlighted: false,
        },
        {
          id: 'healthcare-suite-bd',
          name: 'Healthcare Web Suite (ক্লিনিক + WA)',
          setupFee: 'সেটআপ ফি: ৳৩৫,০০০',
          monthlyFee: '৳৯,৫০০ / মাস*',
          description:
            'প্রাইভেট ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য সম্পূর্ণ ম্যানেজমেন্ট ওয়েব অ্যাপ (*৳৮,০০০ মূল + ৳১,৫০০ হোয়াটসঅ্যাপ/SMS বান্ডেল)।',
          deliverables: [
            'অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন ও রোগীর ইতিহাস',
            'হোয়াটসঅ্যাপ ও ইমেইলে অটো PDF ল্যাব রিপোর্ট ডেলিভারি',
            'দৈনিক টেস্ট আয়, ডাক্তার কমিশন ও ফার্মেসি স্টক',
            'RBAC নিরাপত্তা ও দৈনিক এনক্রিপ্টেড ক্লাউড ব্যাকআপ',
          ],
          highlighted: true,
          badge: 'ক্লিনিক ও ডায়াগনস্টিকের জন্য সেরা',
        },
      ] satisfies LocalizedPricingTier[],
    },
  },
} as const;