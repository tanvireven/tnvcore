'use client';

import React from 'react';
import { Building2, Layers } from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

interface UseCaseItem {
  tag: string;
  audience: string;
  summary: string;
  process: string;
  outcome: string;
  accentGradient: string;
  liveModules: string[];
}

const useCasesContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    processLabel: string;
    outcomeLabel: string;
    modulesLabel: string;
    items: UseCaseItem[];
  }
> = {
  en: {
    eyebrow: 'Tailored Industry Solutions',
    headline: 'Purpose-Built Systems for Healthcare, Global B2B & SMEs.',
    subheadline:
      'Every deployment combines automated data pipelines, multilingual AI, and human oversight tailored to your daily operational workflow.',
    processLabel: 'Automated + Human Process',
    outcomeLabel: 'Operational Outcome',
    modulesLabel: 'Active Workflow Modules:',
    items: [
      {
        tag: 'Healthcare Web Suite',
        audience: 'Hospitals, Clinics & Diagnostic Centers',
        summary:
          'Replaces manual paper registers and costly legacy hospital ERPs with an affordable, cloud-based clinical management suite.',
        process:
          'Patients book serials online while doctors generate fast digital prescriptions. As soon as pathology lab reports are ready, PDFs dispatch automatically via WhatsApp and email under registered-doctor oversight.',
        outcome:
          'Zero manual report delivery delays, accurate doctor commission tracking, real-time pharmacy inventory, and daily revenue visibility.',
        accentGradient: 'from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]',
        liveModules: [
          'Online Serial Booking',
          'Digital Prescription',
          'Auto WhatsApp PDF Report',
          'Billing & Pharmacy Stock',
        ],
      },
      {
        tag: 'Global B2B Automation & BI',
        audience: 'International Agencies & Service Firms',
        summary:
          'Connects fragmented CRMs, spreadsheets, and client intake forms into unified executive dashboards with zero manual copy-pasting.',
        process:
          'AI enriches and scores incoming B2B leads, triggers personalized follow-up sequences, and syncs live revenue, cash flow, and P&L metrics from spreadsheets and POS systems.',
        outcome:
          'Automated daily, weekly, and monthly KPI reporting with standardized CRM hygiene and continuous human QA monitoring.',
        accentGradient: 'from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]',
        liveModules: [
          'AI Lead Scoring',
          'CRM Pipeline Sync',
          'Automated Data Pipeline',
          'Financial KPI Dashboard',
        ],
      },
      {
        tag: 'Starter & Growth AI · Custom ERP',
        audience: 'F-Commerce, SMEs & Institutions',
        summary:
          'Handles 24/7 customer conversations, order fulfillment, and role-based internal operations for growing businesses and institutions.',
        process:
          '24/7 AI sales and support agents respond in Bangla, English, and Banglish across Facebook, WhatsApp, and web—confirming orders, updating stock, generating invoices, and booking couriers.',
        outcome:
          'Instant customer replies around the clock, automated courier tracking alerts, and RBAC-secured web portals with payment gateway integration.',
        accentGradient: 'from-[#EC4899] via-[#8B5CF6] to-[#22D3EE]',
        liveModules: [
          'Bangla / Banglish AI Agent',
          'Auto Order & Invoice',
          'Courier Booking Sync',
          'RBAC Custom ERP',
        ],
      },
    ],
  },
  bn: {
    eyebrow: 'খাতভিত্তিক বিশেষায়িত সলিউশন',
    headline: 'ক্লিনিক, আন্তর্জাতিক B2B এবং দেশীয় SME-এর জন্য কাস্টম সিস্টেম',
    subheadline:
      'প্রতিটি প্রতিষ্ঠানের দৈনন্দিন কাজের ধরন অনুযায়ী অটোমেটেড ডাটা পাইপলাইন, বাংলা/ইংরেজি AI এবং হিউম্যান সুপারভিশনের সমন্বিত সমাধান।',
    processLabel: 'স্বয়ংক্রিয় ও হিউম্যান-সুপারভাইজড প্রক্রিয়া',
    outcomeLabel: 'ব্যবসায়িক ফলাফল',
    modulesLabel: 'সক্রিয় মডিউলসমূহ:',
    items: [
      {
        tag: 'হেলথকেয়ার ওয়েব স্যুট',
        audience: 'হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টার',
        summary:
          'ম্যানুয়াল খাতা-কলম ও ব্যয়বহুল সফটওয়্যারের বদলে জেলা ও উপজেলা পর্যায়ের ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য সাশ্রয়ী ওয়েব অ্যাপ্লিকেশন।',
        process:
          'রোগীরা অনলাইনে সিরিয়াল বুক করতে পারেন এবং ডাক্তাররা দ্রুত ডিজিটাল প্রেসক্রিপশন তৈরি করেন। প্যাথলজি টেস্টের রিপোর্ট তৈরি হওয়া মাত্রই নিবন্ধিত চিকিৎসকের তত্ত্বাবধানে রোগীর হোয়াটসঅ্যাপ ও ইমেইলে অটোমেটিক PDF পৌঁছে যায়।',
        outcome:
          'রিপোর্ট ডেলিভারিতে কোনো বিলম্ব ছাড়াই দৈনিক টেস্টের আয়, ডাক্তারদের কমিশন এবং ফার্মেসি স্টকের নির্ভুল রিয়েল-টাইম হিসাব।',
        accentGradient: 'from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]',
        liveModules: [
          'অনলাইন সিরিয়াল বুকিং',
          'ডিজিটাল প্রেসক্রিপশন',
          'হোয়াটসঅ্যাপ PDF রিপোর্ট',
          'বিলিং ও ফার্মেসি স্টক',
        ],
      },
      {
        tag: 'গ্লোবাল B2B অটোমেশন ও KPI',
        audience: 'আন্তর্জাতিক এজেন্সি ও সার্ভিস প্রতিষ্ঠান',
        summary:
          'বিচ্ছিন্ন স্প্রেডশিট, POS ও CRM ডাটা একত্রিত করে কোনো ম্যানুয়াল এন্ট্রি ছাড়াই রিয়েল-টাইম এক্সিকিউটিভ KPI ড্যাশবোর্ড তৈরি।',
        process:
          'AI-চালিত লিড স্কোরিং ও অটোমেটেড ফলো-আপ ইমেইলের মাধ্যমে সেলস পাইপলাইন সচল রাখা হয় এবং স্প্রেডশিট বা CRM থেকে স্বয়ংক্রিয়ভাবে ডাটা সংগ্রহ করে রিপোর্ট তৈরি হয়।',
        outcome:
          'দৈনিক, সাপ্তাহিক ও মাসিক বিক্রয়, নগদ প্রবাহ এবং লাভ-ক্ষতির স্পষ্ট চিত্র ও শতভাগ নির্ভুল CRM ম্যানেজমেন্ট।',
        accentGradient: 'from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]',
        liveModules: [
          'AI লিড স্কোরিং',
          'CRM পাইপলাইন সিঙ্ক',
          'অটো ডাটা পাইপলাইন',
          'ফিন্যান্সিয়াল KPI ড্যাশবোর্ড',
        ],
      },
      {
        tag: 'স্টার্টার ও গ্রোথ AI · কাস্টম ERP',
        audience: 'এফ-কমার্স, SME ও শিক্ষা প্রতিষ্ঠান',
        summary:
          'অনলাইন শপ, কোচিং সেন্টার ও মাঝারি উৎপাদনকারী প্রতিষ্ঠানের জন্য ২৪/৭ কাস্টমার সাপোর্ট এবং রোল-বেজড কাস্টম ওয়েব পোর্টাল।',
        process:
          'ফেসবুক পেজ, ওয়েবসাইট ও হোয়াটসঅ্যাপে ২৪/৭ বাংলা, ইংরেজি ও Banglish AI এজেন্ট ক্রেতার প্রশ্নের উত্তর দেয়, অর্ডার কনফার্ম করে, ইনভয়েস বানায় ও কুরিয়ার বুকিং সম্পন্ন করে।',
        outcome:
          'তাৎক্ষণিক কাস্টমার রিপ্লাই, অটোমেটিক কুরিয়ার ট্র্যাকিং মেসেজ এবং পেমেন্ট গেটওয়ে ও RBAC নিরাপত্তাসমৃদ্ধ কাস্টম ERP সিস্টেম।',
        accentGradient: 'from-[#EC4899] via-[#8B5CF6] to-[#22D3EE]',
        liveModules: [
          'বাংলা / Banglish AI এজেন্ট',
          'অটো অর্ডার ও ইনভয়েস',
          'কুরিয়ার বুকিং সিঙ্ক',
          'RBAC কাস্টম ERP',
        ],
      },
    ],
  },
};

export function UseCasesSection() {
  const { lang } = useLanguage();
  const content = useCasesContent[lang];

  return (
    <section
      id="solutions"
      className="scroll-mt-20 relative overflow-hidden bg-[#080B1A] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-band-2 pointer-events-none absolute bottom-0 left-10 h-96 w-96 rounded-full opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {content.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {content.items.map((useCase, idx) => (
            <RevealOnScroll key={useCase.audience} delayMs={idx * 120}>
              <GradientBorderCard className="h-full p-7">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Top Gradient Bar */}
                    <div
                      className={`h-1.5 w-16 rounded-full bg-linear-to-r ${useCase.accentGradient}`}
                    />

                    <p className="mt-5 text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                      {useCase.tag}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-white">
                      {useCase.audience}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200">
                      {useCase.summary}
                    </p>

                    <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                          {content.processLabel}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {useCase.process}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-[#C4B5FD] uppercase">
                          {content.outcomeLabel}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          {useCase.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive-style Module Pills */}
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>{content.modulesLabel}</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {useCase.liveModules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GradientBorderCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}