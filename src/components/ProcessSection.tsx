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
        accent: '#22D3EE',
      },
      {
        stepNumber: '02',
        phaseLabel: 'Phase 02',
        title: 'Full-Stack & AI Build',
        description:
          'We develop your custom Next.js/Python web portal, Healthcare Web Suite, 24/7 multilingual AI agent, and automated data pipelines around your tools.',
        accent: '#8B5CF6',
      },
      {
        stepNumber: '03',
        phaseLabel: 'Phase 03',
        title: 'Security & QA Verification',
        description:
          'We configure Role-Based Access Control (RBAC), AES-256 and TLS 1.3 encryption, audit logs, daily cloud backups, and human-in-the-loop QA rules.',
        accent: '#3B82F6',
      },
      {
        stepNumber: '04',
        phaseLabel: 'Phase 04',
        title: 'Launch, Training & Support',
        description:
          'We deploy your system live, train your team with hands-on demos, and provide ongoing monitoring, updates, and executive KPI reporting.',
        accent: '#EC4899',
      },
    ],
  },
  bn: {
    eyebrow: 'কাজের ধাপসমূহ (Execution Roadmap)',
    headline: 'চাহিদা যাচাই থেকে লাইভ অটোমেশন—৪টি সুনির্দিষ্ট ধাপে',
    subheadline:
      'ক্লিনিক, SME এবং আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য স্বচ্ছ পরিকল্পনা, ডেটা নিরাপত্তা এবং ব্যবহারিক প্রশিক্ষণসহ পূর্ণাঙ্গ বাস্তবায়ন প্রক্রিয়া।',
    steps: [
      {
        stepNumber: '01',
        phaseLabel: 'ধাপ ০১',
        title: 'চাহিদা যাচাই ও পরিকল্পনা',
        description:
          'আপনার বর্তমান স্প্রেডশিট, POS, CRM বা ক্লিনিকের কাজের ধরন বিশ্লেষণ করে সুনির্দিষ্ট সিস্টেম আর্কিটেকচার ও স্বচ্ছ বাণিজ্যিক প্রস্তাবনা দেওয়া হয়।',
        accent: '#22D3EE',
      },
      {
        stepNumber: '02',
        phaseLabel: 'ধাপ ০২',
        title: 'সফটওয়্যার ও AI ডেভেলপমেন্ট',
        description:
          'আপনার টুলের সাথে যুক্ত করে কাস্টম Next.js/Python ওয়েব পোর্টাল, হেলথকেয়ার ওয়েব স্যুট, ২৪/৭ বাংলা/Banglish AI এজেন্ট ও অটো ডাটা পাইপলাইন তৈরি করা হয়।',
        accent: '#8B5CF6',
      },
      {
        stepNumber: '03',
        phaseLabel: 'ধাপ ০৩',
        title: 'নিরাপত্তা ও মান যাচাই (QA)',
        description:
          'রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC), AES-256 ও TLS 1.3 এনক্রিপশন, অডিট লগ, দৈনিক ক্লাউড ব্যাকআপ এবং হিউম্যান-সুপারভাইজড QA নিশ্চিত করা হয়।',
        accent: '#3B82F6',
      },
      {
        stepNumber: '04',
        phaseLabel: 'ধাপ ০৪',
        title: 'লাইভ ডিপ্লয়মেন্ট ও প্রশিক্ষণ',
        description:
          'সিস্টেমটি লাইভ করার পর আপনার টিমকে হাতে-কলমে ডেমো প্রশিক্ষণ দেওয়া হয় এবং নিয়মিত মনিটরিং ও রিয়েল-টাইম KPI রিপোর্টিং সাপোর্ট চালু থাকে।',
        accent: '#EC4899',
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
      className="scroll-mt-20 relative overflow-hidden bg-linear-to-b from-[#080B1A] via-[#101432] to-[#080B1A] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
            {content.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {content.subheadline}
          </p>
        </RevealOnScroll>

        <div className="relative mt-16">
          {/* Luminous Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-12 left-12 hidden h-0.5 bg-linear-to-r from-[#22D3EE] via-[#8B5CF6] to-[#EC4899] opacity-45 lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {content.steps.map((step, idx) => (
              <RevealOnScroll key={step.stepNumber} delayMs={idx * 120}>
                <li className="luminous-border-card relative h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#080B1A] text-sm font-extrabold text-white shadow-lg"
                      style={{
                        boxShadow: `0 0 24px ${step.accent}44`,
                      }}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      className="text-xs font-bold tracking-widest uppercase"
                      style={{ color: step.accent }}
                    >
                      {step.phaseLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </li>
              </RevealOnScroll>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}