'use client';

import React from 'react';
import { ShieldCheck, FileCheck2, Wrench, Activity } from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

type DifferentiatorIconName = 'ShieldCheck' | 'FileCheck2' | 'Wrench' | 'Activity';

interface DifferentiatorItem {
  iconName: DifferentiatorIconName;
  subtitle: string;
  title: string;
  description: string;
}

const whyTnvCoreContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    orbitalLabel: string;
    items: DifferentiatorItem[];
  }
> = {
  en: {
    eyebrow: 'Why TNVCore',
    headline: 'Full-Stack Engineering Meets Human-Supervised AI.',
    subheadline:
      'Unlike generic third-party bot wrappers or isolated freelance gigs, TNVCore delivers unified web systems, real-time KPI dashboards, and secure automation built around your actual operations.',
    orbitalLabel: 'Hybrid AI · Human Oversight',
    items: [
      {
        iconName: 'ShieldCheck',
        subtitle: 'Security & Governance',
        title: 'RBAC, AES-256 & Audit Logs',
        description:
          'Strict role-based access control, TLS 1.3 and AES-256 encryption, daily encrypted cloud backups, and registered-doctor oversight for clinical workflows.',
      },
      {
        iconName: 'FileCheck2',
        subtitle: 'Hybrid AI Architecture',
        title: 'Local GPU + Cloud Failover',
        description:
          'Routine Bangla, Banglish, and lab OCR tasks run on dedicated hybrid infrastructure with multi-provider API failover—keeping latency and monthly costs low.',
      },
      {
        iconName: 'Wrench',
        subtitle: 'Zero Disruption',
        title: 'Built Around Your Tools',
        description:
          'We integrate directly with your existing Excel workbooks, Google Sheets, POS, and CRM—no forced platform migrations or third-party bot lock-in.',
      },
      {
        iconName: 'Activity',
        subtitle: 'Unified Stack',
        title: 'Web + AI + KPI Analytics',
        description:
          'One accountable engineering partner handling your full-stack Next.js/Python portals, WhatsApp/Web automation, and executive financial dashboards.',
      },
    ],
  },
  bn: {
    eyebrow: 'কেন TNVCore সেরা',
    headline: 'ফুল-স্ট্যাক সফটওয়্যার ও হিউম্যান-সুপারভাইজড AI-এর সমন্বয়',
    subheadline:
      'সাধারণ থার্ড-পার্টি চ্যাটবট বা বিচ্ছিন্ন গিগের বদলে TNVCore আপনার প্রতিষ্ঠানের জন্য নিজস্ব ব্যাকএন্ড, নিরাপদ ওয়েব পোর্টাল এবং রিয়েল-টাইম KPI ড্যাশবোর্ডের পূর্ণাঙ্গ সমাধান তৈরি করে।',
    orbitalLabel: 'হাইব্রিড AI · হিউম্যান তত্ত্বাবধান',
    items: [
      {
        iconName: 'ShieldCheck',
        subtitle: 'নিরাপত্তা ও গভর্ন্যান্স',
        title: 'RBAC, AES-256 ও অডিট লগ',
        description:
          'রোগী ও ব্যবসার তথ্যের সুরক্ষায় রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC), AES-256 ও TLS 1.3 এনক্রিপশন, দৈনিক এনক্রিপ্টেড ব্যাকআপ এবং ক্লিনিক্যাল রিপোর্টে নিবন্ধিত চিকিৎসকের তত্ত্বাবধান।',
      },
      {
        iconName: 'FileCheck2',
        subtitle: 'হাইব্রিড AI আর্কিটেকচার',
        title: 'লোকাল GPU ও ক্লাউড ফেইলওভার',
        description:
          'বাংলা, Banglish ও ল্যাব রিপোর্ট OCR প্রসেসিংয়ের জন্য হাইব্রিড লোকাল ও ক্লাউড আর্কিটেকচার ব্যবহার করায় খরচ থাকে সাশ্রয়ী এবং সেবা থাকে নিরবচ্ছিন্ন।',
      },
      {
        iconName: 'Wrench',
        subtitle: 'সহজ ইন্টিগ্রেশন',
        title: 'আপনার বর্তমান টুলের সাথে যুক্ত',
        description:
          'পুরোনো সফটওয়্যার বাদ না দিয়েই আপনার বিদ্যমান Excel, Google Sheets, POS ও CRM-এর সাথে সরাসরি অটোমেশন ও রিয়েল-টাইম ড্যাশবোর্ড সংযুক্ত করা হয়।',
      },
      {
        iconName: 'Activity',
        subtitle: 'সমন্বিত সলিউশন',
        title: 'ওয়েব + AI + KPI ড্যাশবোর্ড',
        description:
          'কাস্টম Next.js/Python ওয়েব অ্যাপ্লিকেশন, ২৪/৭ হোয়াটসঅ্যাপ ও ফেসবুক অটোমেশন এবং বিক্রয় ও লাভ-ক্ষতির ড্যাশবোর্ড—সবকিছু এক জায়গায়।',
      },
    ],
  },
};

function DifferentiatorIcon({ name }: { name: DifferentiatorIconName }) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'FileCheck2':
      return <FileCheck2 className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />;
    case 'Activity':
      return <Activity className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
  }
}

export function WhyTNVCoreSection() {
  const { lang } = useLanguage();
  const content = whyTnvCoreContent[lang];

  return (
    <section
      id="why-tnvcore"
      className="scroll-mt-20 relative overflow-hidden bg-[#050713] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="aurora-band-1 pointer-events-none absolute top-1/4 left-1/3 h-96 w-96 rounded-full opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Editorial Typography + Animated Orbital Core Visual */}
          <RevealOnScroll className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
              {content.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              {content.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {content.subheadline}
            </p>

            {/* Abstract Animated Human + AI Core SVG */}
            <div className="mt-10 flex items-center justify-center rounded-3xl border border-white/10 bg-[#080B1A]/90 p-8">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <div className="animate-pulse-glow absolute inset-0 rounded-full bg-linear-to-tr from-[#8B5CF6]/30 via-[#22D3EE]/25 to-[#EC4899]/30 blur-2xl" />
                <svg
                  className="h-full w-full"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="#8B5CF6"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="58"
                    stroke="#22D3EE"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="34"
                    stroke="#EC4899"
                    strokeOpacity="0.6"
                    strokeWidth="2"
                  />
                  <circle cx="100" cy="18" r="5" fill="#8B5CF6" />
                  <circle cx="158" cy="100" r="5" fill="#22D3EE" />
                  <circle cx="42" cy="100" r="5" fill="#EC4899" />
                  <circle cx="100" cy="100" r="14" fill="#22D3EE" fillOpacity="0.25" />
                  <circle cx="100" cy="100" r="6" fill="#FFFFFF" />
                </svg>
                <span className="pointer-events-none absolute bottom-2 text-[11px] font-bold tracking-widest text-slate-300 uppercase">
                  {content.orbitalLabel}
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: 4 Differentiator Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {content.items.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 100}>
                <GradientBorderCard className="h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                    <DifferentiatorIcon name={item.iconName} />
                  </div>
                  <p className="mt-5 text-[11px] font-bold tracking-wider text-[#22D3EE] uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </GradientBorderCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}