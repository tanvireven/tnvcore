'use client';

import React from 'react';
import { Clock, Unplug, FileSpreadsheet, Sparkles } from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

type ProblemIconName = 'Clock' | 'Unplug' | 'FileSpreadsheet';

interface ProblemItem {
  iconName: ProblemIconName;
  accentColor: 'violet' | 'cyan' | 'magenta';
  metricTag: string;
  title: string;
  description: string;
  resolution: string;
}

const problemContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    resolutionLabel: string;
    items: ProblemItem[];
  }
> = {
  en: {
    eyebrow: 'The Operational Bottleneck',
    headline: 'Manual Paperwork & Disconnected Workflows Slow Growth.',
    subheadline:
      'Whether you operate a diagnostic clinic, an F-commerce brand, or a global B2B team, repetitive manual tasks drain time, accuracy, and operating margin.',
    resolutionLabel: 'TNVCore Resolution',
    items: [
      {
        iconName: 'Clock',
        accentColor: 'violet',
        metricTag: '24/7 Response Gap',
        title: 'Slow Replies & Repetitive Order Tasks',
        description:
          'Manually answering customer messages across Facebook, WhatsApp, and web—then copying orders into sheets and booking couriers—leads to missed sales and delays.',
        resolution:
          '24/7 Bangla, English, and Banglish AI agents automate customer replies, order confirmation, invoicing, and courier dispatch.',
      },
      {
        iconName: 'FileSpreadsheet',
        accentColor: 'magenta',
        metricTag: 'Healthcare & SMEs',
        title: 'Manual Clinic Registers & Costly Legacy ERPs',
        description:
          'District and upazila clinics often struggle between error-prone paper registers for prescriptions and lab reports or prohibitively expensive hospital software.',
        resolution:
          'An affordable cloud Healthcare Web Suite with online serials, digital prescriptions, and instant WhatsApp/Email PDF lab reports.',
      },
      {
        iconName: 'Unplug',
        accentColor: 'cyan',
        metricTag: 'Data Silos',
        title: 'Disconnected Spreadsheets, POS & CRMs',
        description:
          'Manually reconciling numbers across Excel, Google Sheets, POS, and CRMs delays reporting and hides real-time sales, cash flow, and P&L visibility.',
        resolution:
          'Automated data pipelines and CRM sync feeding live daily, weekly, and monthly KPI dashboards with zero manual entry.',
      },
    ],
  },
  bn: {
    eyebrow: 'ব্যবসায়িক ও অপারেশনাল প্রতিবন্ধকতা',
    headline: 'ম্যানুয়াল কাগজপত্র ও বিচ্ছিন্ন সিস্টেম ব্যবসার গতি কমিয়ে দেয়',
    subheadline:
      'হাসপাতাল-ক্লিনিক, অনলাইন শপ কিংবা আন্তর্জাতিক B2B প্রতিষ্ঠান—দৈনন্দিন ম্যানুয়াল কাজের চাপে প্রচুর সময় ও অর্থের অপচয় হয়।',
    resolutionLabel: 'TNVCore সমাধান',
    items: [
      {
        iconName: 'Clock',
        accentColor: 'violet',
        metricTag: '২৪/৭ সাপোর্ট ও অর্ডার',
        title: 'কাস্টমার রিপ্লাই ও অর্ডার প্রসেসিংয়ে ধীরগতি',
        description:
          'ফেসবুক, হোয়াটসঅ্যাপ ও ওয়েবসাইটে ম্যানুয়ালি ক্রেতার প্রশ্নের উত্তর দেওয়া, অর্ডার এন্ট্রি করা এবং কুরিয়ার বুকিং দিতে প্রচুর সময় নষ্ট হয় ও অর্ডার হাতছাড়া হয়।',
        resolution:
          '২৪/৭ বাংলা, ইংরেজি ও Banglish AI এজেন্ট স্বয়ংক্রিয়ভাবে ক্রেতার উত্তর দেয়, অর্ডার কনফার্ম করে, ইনভয়েস বানায় ও কুরিয়ার বুকিং সম্পন্ন করে।',
      },
      {
        iconName: 'FileSpreadsheet',
        accentColor: 'magenta',
        metricTag: 'ক্লিনিক ও ডায়াগনস্টিক',
        title: 'ম্যানুয়াল ক্লিনিক রেজিস্টার ও ব্যয়বহুল সফটওয়্যার',
        description:
          'জেলা ও উপজেলা পর্যায়ের হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো এখনো কাগজপত্রের ঝামেলা অথবা অতিরিক্ত ব্যয়বহুল বিদেশি সফটওয়্যারের ওপর নির্ভরশীল।',
        resolution:
          'সাশ্রয়ী হেলথকেয়ার ওয়েব স্যুটের মাধ্যমে অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন এবং হোয়াটসঅ্যাপ ও ইমেইলে অটো PDF ল্যাব রিপোর্ট ডেলিভারি।',
      },
      {
        iconName: 'Unplug',
        accentColor: 'cyan',
        metricTag: 'ডেটা ও KPI বিশ্লেষণ',
        title: 'বিচ্ছিন্ন স্প্রেডশিট, POS ও CRM ডেটা',
        description:
          'স্প্রেডশিট, POS বা CRM থেকে ম্যানুয়ালি হিসাব মেলাতে গিয়ে ভুল হয় এবং দৈনিক বিক্রয়, নগদ প্রবাহ ও লাভ-ক্ষতির সঠিক চিত্র সময়মতো পাওয়া যায় না।',
        resolution:
          'অটোমেটেড ডাটা পাইপলাইনের মাধ্যমে কোনো ম্যানুয়াল এন্ট্রি ছাড়াই রিয়েল-টাইম KPI ড্যাশবোর্ড এবং দৈনিক, সাপ্তাহিক ও মাসিক রিপোর্ট।',
      },
    ],
  },
};

function ProblemIcon({ name }: { name: ProblemIconName }) {
  switch (name) {
    case 'Clock':
      return <Clock className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'Unplug':
      return <Unplug className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
  }
}

export function ProblemSection() {
  const { lang } = useLanguage();
  const content = problemContent[lang];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#0D102B] via-[#15133C] to-[#080B1A] py-24 sm:py-28">
      {/* Ambient shifting color lights */}
      <div
        aria-hidden="true"
        className="aurora-band-2 pointer-events-none absolute top-10 left-1/4 h-80 w-130 rounded-full opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {content.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3">
          {content.items.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 120}>
              <GradientBorderCard
                className="h-full p-7"
                glowColor={
                  item.accentColor === 'violet'
                    ? 'rgba(139, 92, 246, 0.28)'
                    : item.accentColor === 'cyan'
                    ? 'rgba(34, 211, 238, 0.28)'
                    : 'rgba(236, 72, 153, 0.28)'
                }
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/6">
                        <ProblemIcon name={item.iconName} />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-[11px] font-semibold text-slate-300">
                        {item.metricTag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-4">
                    <p className="text-[11px] font-bold tracking-wider text-[#22D3EE] uppercase">
                      {content.resolutionLabel}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.resolution}
                    </p>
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