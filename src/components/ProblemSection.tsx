'use client';

import React from 'react';
import Image from 'next/image';
import { Clock, Unplug, FileSpreadsheet } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

type ProblemIconName = 'Clock' | 'Unplug' | 'FileSpreadsheet';

interface ProblemItem {
  iconName: ProblemIconName;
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
        metricTag: '24/7 Response Gap',
        title: 'Slow Replies & Repetitive Order Tasks',
        description:
          'Manually answering customer messages across Facebook, WhatsApp, and web—then copying orders into sheets and booking couriers—leads to missed sales and delays.',
        resolution:
          '24/7 Bangla, English, and Banglish AI agents automate customer replies, order confirmation, invoicing, and courier dispatch.',
      },
      {
        iconName: 'FileSpreadsheet',
        metricTag: 'Healthcare & SMEs',
        title: 'Manual Clinic Registers & Costly Legacy ERPs',
        description:
          'District and upazila clinics often struggle between error-prone paper registers for prescriptions and lab reports or prohibitively expensive hospital software.',
        resolution:
          'An affordable cloud Healthcare Web Suite with online serials, digital prescriptions, and instant WhatsApp/Email PDF lab reports.',
      },
      {
        iconName: 'Unplug',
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
        metricTag: '২৪/৭ সাপোর্ট ও অর্ডার',
        title: 'কাস্টমার রিপ্লাই ও অর্ডার প্রসেসিংয়ে ধীরগতি',
        description:
          'ফেসবুক, হোয়াটসঅ্যাপ ও ওয়েবসাইটে ম্যানুয়ালি ক্রেতার প্রশ্নের উত্তর দেওয়া, অর্ডার এন্ট্রি করা এবং কুরিয়ার বুকিং দিতে প্রচুর সময় নষ্ট হয় ও অর্ডার হাতছাড়া হয়।',
        resolution:
          '২৪/৭ বাংলা, ইংরেজি ও Banglish AI এজেন্ট স্বয়ংক্রিয়ভাবে ক্রেতার উত্তর দেয়, অর্ডার কনফার্ম করে, ইনভয়েস বানায় ও কুরিয়ার বুকিং সম্পন্ন করে।',
      },
      {
        iconName: 'FileSpreadsheet',
        metricTag: 'ক্লিনিক ও ডায়াগনস্টিক',
        title: 'ম্যানুয়াল ক্লিনিক রেজিস্টার ও ব্যয়বহুল সফটওয়্যার',
        description:
          'জেলা ও উপজেলা পর্যায়ের হাসপাতাল ও ডায়াগনস্টিক সেন্টারগুলো এখনো কাগজপত্রের ঝামেলা অথবা অতিরিক্ত ব্যয়বহুল বিদেশি সফটওয়্যারের ওপর নির্ভরশীল।',
        resolution:
          'সাশ্রয়ী হেলথকেয়ার ওয়েব স্যুটের মাধ্যমে অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন এবং হোয়াটসঅ্যাপ ও ইমেইলে অটো PDF ল্যাব রিপোর্ট ডেলিভারি।',
      },
      {
        iconName: 'Unplug',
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
      return <Clock className="h-5 w-5 text-[#536A8A]" aria-hidden="true" />;
    case 'Unplug':
      return <Unplug className="h-5 w-5 text-[#287E83]" aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export function ProblemSection() {
  const { lang } = useLanguage();
  const content = problemContent[lang];

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase">
              {content.eyebrow}
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight text-[#172033] sm:text-5xl">
              {content.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526174] sm:text-lg">
              {content.subheadline}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:justify-self-end lg:mr-3">
            <div
              aria-hidden="true"
              className="absolute inset-2 translate-x-3 translate-y-3 rounded-[1.5rem] bg-[#EAF3F3]"
            />
            <div className="relative rounded-[1.5rem] border border-[#D8E3E4] bg-white p-2 shadow-[0_24px_60px_-40px_rgba(23,32,51,0.48)]">
              <div className="relative aspect-[1.3] overflow-hidden rounded-[1.1rem] bg-[#F4F1EA]">
                <Image
                  src="/images/manual-workflows.jpg"
                  preload
                  alt={
                    lang === 'bn'
                      ? 'কাগজের ফাইল ও রেজিস্টারে ভরা একটি অফিস'
                      : 'An office desk crowded with paper files and registers'
                  }
                  fill
                  sizes="(min-width: 1280px) 340px, (min-width: 1024px) 30vw, min(88vw, 352px)"
                  className="object-cover object-[center_68%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 -left-3 flex items-center gap-2.5 rounded-xl border border-[#E6E0D6] bg-white px-3.5 py-3 shadow-[0_14px_36px_-22px_rgba(23,32,51,0.5)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#C68A4B]"
              />
              <span className="text-xs font-semibold text-[#344054]">
                {lang === 'bn' ? 'ম্যানুয়াল প্রক্রিয়া' : 'Manual-first operations'}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {content.items.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 80} className="h-full">
              <article className="card-hover h-full rounded-2xl border border-[#E6E0D6] bg-[#FBF8F1] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E0D6] bg-white">
                    <ProblemIcon name={item.iconName} />
                  </div>
                  <span className="rounded-full border border-[#E6E0D6] bg-white px-3 py-1 text-[10px] font-medium text-[#687486] sm:text-[11px]">
                    {item.metricTag}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold leading-snug text-[#172033]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-[#E6E0D6] pt-4">
                  <p className="text-[11px] font-semibold tracking-wide text-[#0E7490] uppercase">
                    {content.resolutionLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#40516A]">
                    {item.resolution}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}