'use client';

import React from 'react';
import { ShieldCheck, FileCheck2, Wrench, Activity } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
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
    headline: 'ফুল-স্ট্যাক সফটওয়্যার ও হিউম্যান-সুপারভাইজড AI-এর সমন্বয়',
    subheadline:
      'সাধারণ থার্ড-পার্টি চ্যাটবট বা বিচ্ছিন্ন গিগের বদলে TNVCore আপনার প্রতিষ্ঠানের জন্য নিজস্ব ব্যাকএন্ড, নিরাপদ ওয়েব পোর্টাল এবং রিয়েল-টাইম KPI ড্যাশবোর্ডের পূর্ণাঙ্গ সমাধান তৈরি করে।',
    orbitalLabel: 'হাইব্রিড AI · হিউম্যান তত্ত্বাবধান',
    items: [
      {
        iconName: 'ShieldCheck',
        subtitle: 'নিরাপত্তা ও গভর্ন্যান্স',
        title: 'RBAC, AES-256 ও অডিট লগ',
        description:
          'রোগী ও ব্যবসার তথ্যের সুরক্ষায় রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC), AES-256 ও TLS 1.3 এনক্রিপশন, দৈনিক এনক্রিপ্টেড ব্যাকআপ এবং ক্লিনিক্যাল রিপোর্টে নিবন্ধিত চিকিৎসকের তত্ত্বাবধান।',
      },
      {
        iconName: 'FileCheck2',
        subtitle: 'হাইব্রিড AI আর্কিটেকচার',
        title: 'লোকাল GPU ও ক্লাউড ফেইলওভার',
        description:
          'বাংলা, Banglish ও ল্যাব রিপোর্ট OCR প্রসেসিংয়ের জন্য হাইব্রিড লোকাল ও ক্লাউড আর্কিটেকচার ব্যবহার করায় খরচ থাকে সাশ্রয়ী এবং সেবা থাকে নিরবচ্ছিন্ন।',
      },
      {
        iconName: 'Wrench',
        subtitle: 'সহজ ইন্টিগ্রেশন',
        title: 'আপনার বর্তমান টুলের সাথে যুক্ত',
        description:
          'পুরোনো সফটওয়্যার বাদ না দিয়েই আপনার বিদ্যমান Excel, Google Sheets, POS ও CRM-এর সাথে সরাসরি অটোমেশন ও রিয়েল-টাইম ড্যাশবোর্ড সংযুক্ত করা হয়।',
      },
      {
        iconName: 'Activity',
        subtitle: 'সমন্বিত সলিউশন',
        title: 'ওয়েব + AI + KPI ড্যাশবোর্ড',
        description:
          'কাস্টম Next.js/Python ওয়েব অ্যাপ্লিকেশন, ২৪/৭ হোয়াটসঅ্যাপ ও ফেসবুক অটোমেশন এবং বিক্রয় ও লাভ-ক্ষতির ড্যাশবোর্ড—সবকিছু এক জায়গায়।',
      },
    ],
  },
};

function DifferentiatorIcon({ name }: { name: DifferentiatorIconName }) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className="h-5 w-5 text-[#0E7490]" aria-hidden="true" />;
    case 'FileCheck2':
      return <FileCheck2 className="h-5 w-5 text-[#536A8A]" aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
    case 'Activity':
      return <Activity className="h-5 w-5 text-[#0E7490]" aria-hidden="true" />;
  }
}

export function WhyTNVCoreSection() {
  const { lang } = useLanguage();
  const content = whyTnvCoreContent[lang];

  return (
    <section
      id="why-tnvcore"
      className="scroll-mt-20 relative overflow-hidden bg-[#F1F5F8] py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight text-[#172033] sm:text-5xl">
              {content.headline}
            </h2>
          </div>
          <div className="max-w-2xl lg:col-span-5">
            <p className="text-base leading-relaxed text-[#526174] sm:text-lg">
              {content.subheadline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 border-t border-[#E6E0D6] pt-3 text-xs font-semibold tracking-wide text-[#0E7490] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
              {content.orbitalLabel}
            </p>
          </div>
        </RevealOnScroll>

        <ul className="mt-12 grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
          {content.items.map((item, idx) => (
            <li key={item.title} className="h-full">
              <RevealOnScroll delayMs={idx * 80} className="h-full">
                <article className="h-full border-t border-[#D8D4CB] pt-5">
                  <div className="flex items-center justify-between">
                    <DifferentiatorIcon name={item.iconName} />
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#526174]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-5 text-[11px] font-semibold tracking-wide text-[#0E7490] uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[#172033] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                    {item.description}
                  </p>
                </article>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}