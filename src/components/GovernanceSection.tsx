'use client';

import React from 'react';
import {
  Building2,
  GraduationCap,
  Globe2,
  Cpu,
  ShieldCheck,
  Wifi,
  CheckCircle2,
  Server,
  Lock,
} from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

interface InfraCardItem {
  id: string;
  icon: 'cpu' | 'shield' | 'wifi';
  badge: string;
  title: string;
  description: string;
  specs: string[];
}

const governanceContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    founderBadge: string;
    founderName: string;
    founderRole: string;
    founderBio: string;
    credentials: {
      icon: 'grad' | 'globe' | 'office';
      label: string;
      value: string;
    }[];
    revenueModelTitle: string;
    revenuePillars: {
      tag: string;
      detail: string;
    }[];
    infraHeader: string;
    infraSubheader: string;
    infraCards: InfraCardItem[];
  }
> = {
  en: {
    eyebrow: 'Leadership & Technical Governance',
    headline: 'Built on Engineering Discipline & Enterprise Security.',
    subheadline:
      'Transparent leadership, a dual-currency B2B & SaaS revenue model, and resilient hybrid infrastructure engineered for continuous reliability.',
    founderBadge: 'Founder & Principal Engineer',
    founderName: 'Md Tanvir Hossain',
    founderRole: 'B.Sc. in Computer Science & Engineering · Automation & BI Architect',
    founderBio:
      'Experienced in building automated data pipelines, real-time financial KPI dashboards, and role-based web applications for international B2B clients as well as healthcare and SME systems in Bangladesh.',
    credentials: [
      {
        icon: 'grad',
        label: 'Academic & Technical Background',
        value: 'B.Sc. in CSE (Varendra University) · Full-Stack Web, Python & BI Systems',
      },
      {
        icon: 'globe',
        label: 'Global & Domestic Delivery',
        value: 'US/International B2B Retainers & Bangladesh Healthcare/SME Suites',
      },
      {
        icon: 'office',
        label: 'Registered Operations Hub',
        value: 'Chowdala, Gomastapur, Chapainawabganj, Bangladesh',
      },
    ],
    revenueModelTitle: 'Dual-Market Revenue Architecture',
    revenuePillars: [
      {
        tag: 'Domestic Recurring SaaS (BDT)',
        detail:
          'Predictable monthly subscriptions from clinics, diagnostic centers, and SMEs.',
      },
      {
        tag: 'International B2B Exports (USD)',
        detail:
          'High-margin automation builds and monthly retainers settled via Upwork Escrow & authorized SWIFT/bank channels.',
      },
    ],
    infraHeader: 'Hybrid Infrastructure & Security Architecture',
    infraSubheader:
      'Designed to minimize cloud token overhead while safeguarding sensitive clinical and financial records.',
    infraCards: [
      {
        id: 'hybrid-compute',
        icon: 'cpu',
        badge: 'Compute & AI Layer',
        title: 'Hybrid Local GPU + Cloud Failover',
        description:
          'Routine Bangla, English, and Banglish NLP classification and pathology lab OCR run on dedicated local GPU workstations, backed by multi-provider cloud LLM failover.',
        specs: [
          'Low-latency local inference for routine tasks',
          'Automatic cloud API failover under peak load',
          'Optimized unit economics & predictable margins',
        ],
      },
      {
        id: 'data-security',
        icon: 'shield',
        badge: 'Data & Clinical Governance',
        title: 'RBAC, AES-256 & Registered Doctor Oversight',
        description:
          'Strict role-based access control and end-to-end encryption protect patient profiles, prescriptions, and financial ledgers across all modules.',
        specs: [
          'TLS 1.3 in transit & AES-256 encryption at rest',
          'Patient digital consent & immutable audit logs',
          'Daily encrypted backups & licensed doctor verification',
        ],
      },
      {
        id: 'uptime-continuity',
        icon: 'wifi',
        badge: 'Business Continuity',
        title: 'Redundant Power & Dual-ISP Connectivity',
        description:
          'Regional operations hub engineered with multi-layer power and network redundancy so client portals and automated workflows stay online 24/7.',
        specs: [
          'Dual-band broadband + automatic 4G/5G failover',
          'Online UPS battery backup for uninterrupted uptime',
          'Automated health checks & incident response protocol',
        ],
      },
    ],
  },
  bn: {
    eyebrow: 'নেতৃত্ব ও কারিগরি গভর্ন্যান্স',
    headline: 'দক্ষ ইঞ্জিনিয়ারিং নেতৃত্ব ও এন্টারপ্রাইজ ডেটা সুরক্ষা',
    subheadline:
      'স্বচ্ছ প্রাতিষ্ঠানিক কাঠামো, দেশীয় ও বৈদেশিক মুদ্রার সমন্বিত রেভিনিউ মডেল এবং নিরবচ্ছিন্ন সেবার জন্য হাইব্রিড অবকাঠামো।',
    founderBadge: 'প্রতিষ্ঠাতা ও প্রিন্সিপাল ইঞ্জিনিয়ার',
    founderName: 'মোঃ তানভীর হোসেন (Md Tanvir Hossain)',
    founderRole: 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE) · অটোমেশন ও BI আর্কিটেক্ট',
    founderBio:
      'আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য অটোমেটেড ডাটা পাইপলাইন ও রিয়েল-টাইম ফিন্যান্সিয়াল KPI ড্যাশবোর্ড এবং বাংলাদেশের হাসপাতাল, ক্লিনিক ও SME-এর জন্য ফুল-স্ট্যাক ওয়েব ও AI সিস্টেম নির্মাণে বাস্তব অভিজ্ঞতাসম্পন্ন।',
    credentials: [
      {
        icon: 'grad',
        label: 'একাডেমিক ও কারিগরি যোগ্যতা',
        value: 'B.Sc. in CSE (বরেন্দ্র বিশ্ববিদ্যালয়) · ফুল-স্ট্যাক ওয়েব, Python ও BI সিস্টেম',
      },
      {
        icon: 'globe',
        label: 'দেশীয় ও আন্তর্জাতিক কার্যক্রম',
        value: 'আমেরিকান B2B রিটেনার ক্লায়েন্ট এবং বাংলাদেশের ক্লিনিক ও SME সলিউশন',
      },
      {
        icon: 'office',
        label: 'নিবন্ধিত অফিস ও অপারেশনস হাব',
        value: 'চৌডালা, গোমস্তাপুর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ',
      },
    ],
    revenueModelTitle: 'ডুয়াল-মার্কেট রেভিনিউ মডেল',
    revenuePillars: [
      {
        tag: 'দেশীয় মাসিক সাবস্ক্রিপশন (BDT ৳)',
        detail:
          'প্রাইভেট ক্লিনিক, ডায়াগনস্টিক সেন্টার ও SME থেকে নিয়মিত মাসিক রিকারিং আয় (MRR)।',
      },
      {
        tag: 'আন্তর্জাতিক B2B এক্সপোর্ট (USD $)',
        detail:
          'Upwork Escrow ও অনুমোদিত ব্যাংকিং/SWIFT চ্যানেলের মাধ্যমে বৈদেশিক মুদ্রা (রেমিট্যান্স) আয়।',
      },
    ],
    infraHeader: 'হাইব্রিড অবকাঠামো ও সিকিউরিটি আর্কিটেকচার',
    infraSubheader:
      'ক্লাউড খরচ নিয়ন্ত্রণে রেখে রোগী ও ব্যবসার সংবেদনশীল তথ্যের সর্বোচ্চ নিরাপত্তা নিশ্চিত করার কারিগরি কাঠামো।',
    infraCards: [
      {
        id: 'hybrid-compute',
        icon: 'cpu',
        badge: 'কম্পিউট ও AI লেয়ার',
        title: 'হাইব্রিড লোকাল GPU + ক্লাউড ফেইলওভার',
        description:
          'দৈনন্দিন বাংলা, ইংরেজি ও Banglish প্রসেসিং এবং ল্যাব রিপোর্ট OCR নিজস্ব লোকাল GPU ওয়ার্কস্টেশনে পরিচালিত হয়, সাথে মাল্টি-প্রোভাইডার ক্লাউড API ব্যাকআপ থাকে।',
        specs: [
          'রুটিন কাজে অত্যন্ত কম খরচে দ্রুত লোকাল প্রসেসিং',
          'অতিরিক্ত লোডে স্বয়ংক্রিয় ক্লাউড API ফেইলওভার',
          'সার্ভার খরচ কম থাকায় টেকসই ও লাভজনক প্রফিট মার্জিন',
        ],
      },
      {
        id: 'data-security',
        icon: 'shield',
        badge: 'ডেটা ও ক্লিনিক্যাল গভর্ন্যান্স',
        title: 'RBAC, AES-256 ও নিবন্ধিত চিকিৎসকের তত্ত্বাবধান',
        description:
          'রোগীর প্রোফাইল, প্রেসক্রিপশন ও আর্থিক হিসাব সুরক্ষিত রাখতে কঠোর রোল-বেজড অ্যাক্সেস কন্ট্রোল এবং আধুনিক এনক্রিপশন ব্যবহার করা হয়।',
        specs: [
          'ট্রান্সমিশনে TLS 1.3 এবং স্টোরেজে AES-256 এনক্রিপশন',
          'রোগীর ডিজিটাল সম্মতি ও অপরিবর্তনীয় অডিট লগ',
          'দৈনিক এনক্রিপ্টেড ব্যাকআপ ও নিবন্ধিত ডাক্তারের যাচাই',
        ],
      },
      {
        id: 'uptime-continuity',
        icon: 'wifi',
        badge: 'বিজনেস কন্টিনিউটি',
        title: 'নিরবচ্ছিন্ন পাওয়ার ও ডুয়াল-ISP ব্যাকআপ',
        description:
          'আঞ্চলিক অফিস থেকে ২৪/৭ নিরবচ্ছিন্ন ক্লায়েন্ট সেবা নিশ্চিত করতে মাল্টি-লেয়ার বিদ্যুৎ ও ইন্টারনেট ব্যাকআপ ব্যবস্থা চালু রয়েছে।',
        specs: [
          'ডুয়াল ব্রডব্যান্ড লাইন + অটোমেটিক 4G/5G ব্যাকআপ',
          'বিদ্যুৎ বিভ্রাটে নিরবচ্ছিন্ন কাজের জন্য অনলাইন UPS সাপোর্ট',
          'স্বয়ংক্রিয় সার্ভার হেলথ মনিটরিং ও ইনসিডেন্ট রেসপন্স',
        ],
      },
    ],
  },
};

function InfraCardIcon({ type }: { type: InfraCardItem['icon'] }) {
  switch (type) {
    case 'cpu':
      return <Cpu className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'wifi':
      return <Wifi className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
  }
}

export function GovernanceSection() {
  const { lang } = useLanguage();
  const content = governanceContent[lang];

  return (
    <section
      id="governance"
      className="scroll-mt-20 relative overflow-hidden bg-[#050713] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-band-2 pointer-events-none absolute top-1/4 right-1/4 h-96 w-96 rounded-full opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealOnScroll className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {content.subheadline}
          </p>
        </RevealOnScroll>

        {/* Main 12-Column Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Founder & Institutional Credibility Card */}
          <RevealOnScroll className="lg:col-span-5">
            <div className="luminous-border-card rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="animated-gradient-btn flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl p-0.5 shadow-[0_0_24px_rgba(139,92,246,0.45)]">
                  <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#080B1A] text-lg font-extrabold text-[#22D3EE]">
                    TH
                  </div>
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#8B5CF6]/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#C4B5FD] uppercase">
                    {content.founderBadge}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {content.founderName}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-xs font-semibold text-[#22D3EE]">
                {content.founderRole}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {content.founderBio}
              </p>

              {/* Verified Credentials & Office Details */}
              <div className="mt-6 space-y-3.5 border-t border-white/10 pt-5">
                {content.credentials.map((cred) => (
                  <div key={cred.label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                      {cred.icon === 'grad' && (
                        <GraduationCap className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                      )}
                      {cred.icon === 'globe' && (
                        <Globe2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                      )}
                      {cred.icon === 'office' && (
                        <Building2 className="h-4 w-4 text-[#EC4899]" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        {cred.label}
                      </p>
                      <p className="mt-0.5 text-xs font-medium leading-relaxed text-slate-200">
                        {cred.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dual-Currency Revenue Model Box */}
              <div className="mt-6 rounded-2xl border border-[#22D3EE]/25 bg-[#080B1A]/90 p-4">
                <p className="text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                  {content.revenueModelTitle}
                </p>
                <div className="mt-3 space-y-2.5">
                  {content.revenuePillars.map((pillar) => (
                    <div key={pillar.tag} className="rounded-xl bg-white/[0.03] p-2.5">
                      <p className="text-xs font-bold text-white">{pillar.tag}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-300">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right 7 Columns: Hybrid Infrastructure & Security Stack */}
          <div className="space-y-5 lg:col-span-7">
            <RevealOnScroll>
              <div className="flex items-center gap-2.5">
                <Server className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {content.infraHeader}
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                {content.infraSubheader}
              </p>
            </RevealOnScroll>

            {content.infraCards.map((card, idx) => (
              <RevealOnScroll key={card.id} delayMs={idx * 100}>
                <GradientBorderCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                        <InfraCardIcon type={card.icon} />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold tracking-wider text-[#22D3EE] uppercase">
                          {card.badge}
                        </span>
                        <h4 className="text-lg font-bold text-white">
                          {card.title}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {card.description}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-3">
                    {card.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </GradientBorderCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}