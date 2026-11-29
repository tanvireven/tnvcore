'use client';

import React from 'react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

interface ProcessStep {
  stepNumber: string;
  phaseLabel: string;
  title: string;
  description: string;
  accent: string;
}

const processContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    steps: ProcessStep[];
  }
> = {
  en: {
    eyebrow: 'Execution Roadmap',
    headline: 'From Discovery to Live Automation in 4 Clear Phases.',
    subheadline:
      'A structured engineering workflow designed for clinics, SMEs, and global B2B teams—with transparent scope, security governance, and hands-on training.',
    steps: [
      {
        stepNumber: '01',
        phaseLabel: 'Phase 01',
        title: 'Discovery & Architecture',
        description:
          'We audit your current spreadsheets, POS, CRM, or clinic workflow, map bottlenecks, and deliver a clear technical scope and commercial quotation.',
        accent: '#287E83',
      },
      {
        stepNumber: '02',
        phaseLabel: 'Phase 02',
        title: 'Full-Stack & AI Build',
        description:
          'We develop your custom Next.js/Python web portal, Healthcare Web Suite, 24/7 multilingual AI agent, and automated data pipelines around your tools.',
        accent: '#536A8A',
      },
      {
        stepNumber: '03',
        phaseLabel: 'Phase 03',
        title: 'Security & QA Verification',
        description:
          'We configure Role-Based Access Control (RBAC), AES-256 and TLS 1.3 encryption, audit logs, daily cloud backups, and human-in-the-loop QA rules.',
        accent: '#526F8D',
      },
      {
        stepNumber: '04',
        phaseLabel: 'Phase 04',
        title: 'Launch, Training & Support',
        description:
          'We deploy your system live, train your team with hands-on demos, and provide ongoing monitoring, updates, and executive KPI reporting.',
        accent: '#2563EB',
      },
    ],
  },
  bn: {
    eyebrow: 'কাজের ধাপসমূহ (Execution Roadmap)',
    headline: 'চাহিদা যাচাই থেকে লাইভ অটোমেশন—৪টি সুনির্দিষ্ট ধাপে',
    subheadline:
      'ক্লিনিক, SME এবং আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য স্বচ্ছ পরিকল্পনা, ডেটা নিরাপত্তা এবং ব্যবহারিক প্রশিক্ষণসহ পূর্ণাঙ্গ বাস্তবায়ন প্রক্রিয়া।',
    steps: [
      {
        stepNumber: '01',
        phaseLabel: 'ধাপ ০১',
        title: 'চাহিদা যাচাই ও পরিকল্পনা',
        description:
          'আপনার বর্তমান স্প্রেডশিট, POS, CRM বা ক্লিনিকের কাজের ধরন বিশ্লেষণ করে সুনির্দিষ্ট সিস্টেম আর্কিটেকচার ও স্বচ্ছ বাণিজ্যিক প্রস্তাবনা দেওয়া হয়।',
        accent: '#287E83',
      },
      {
        stepNumber: '02',
        phaseLabel: 'ধাপ ০২',
        title: 'সফটওয়্যার ও AI ডেভেলপমেন্ট',
        description:
          'আপনার টুলের সাথে যুক্ত করে কাস্টম Next.js/Python ওয়েব পোর্টাল, হেলথকেয়ার ওয়েব স্যুট, ২৪/৭ বাংলা/Banglish AI এজেন্ট ও অটো ডাটা পাইপলাইন তৈরি করা হয়।',
        accent: '#536A8A',
      },
      {
        stepNumber: '03',
        phaseLabel: 'ধাপ ০৩',
        title: 'নিরাপত্তা ও মান যাচাই (QA)',
        description:
          'রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC), AES-256 ও TLS 1.3 এনক্রিপশন, অডিট লগ, দৈনিক ক্লাউড ব্যাকআপ এবং হিউম্যান-সুপারভাইজড QA নিশ্চিত করা হয়।',
        accent: '#526F8D',
      },
      {
        stepNumber: '04',
        phaseLabel: 'ধাপ ০৪',
        title: 'লাইভ ডিপ্লয়মেন্ট ও প্রশিক্ষণ',
        description:
          'সিস্টেমটি লাইভ করার পর আপনার টিমকে হাতে-কলমে ডেমো প্রশিক্ষণ দেওয়া হয় এবং নিয়মিত মনিটরিং ও রিয়েল-টাইম KPI রিপোর্টিং সাপোর্ট চালু থাকে।',
        accent: '#2563EB',
      },
    ],
  },
};

export function ProcessSection() {
  const { lang } = useLanguage();
  const content = processContent[lang];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 relative overflow-hidden bg-[#F4F1EA] py-20 sm:py-24"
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
          <p className="max-w-2xl border-l-2 border-[#0E7490]/30 pl-5 text-base leading-relaxed text-[#526174] lg:col-span-5">
            {content.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-12">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {content.steps.map((step, idx) => (
              <li key={step.stepNumber} className="h-full">
                <RevealOnScroll
                  delayMs={idx * 80}
                  className="card-hover h-full border-t border-[#D8D4CB] bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-medium tracking-tight text-[#0E7490]">
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-semibold tracking-wide text-[#526174] uppercase">
                      {step.phaseLabel}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold text-[#172033]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                    {step.description}
                  </p>
                </RevealOnScroll>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}