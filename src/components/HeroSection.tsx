'use client';

import React from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Cpu,
  Database,
  ListChecks,
  BarChart3,
} from 'lucide-react';
import { AnimatedAurora, ParticleField } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';

interface HeroSectionProps {
  onBookCall: () => void;
}

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="animated-mesh-bg relative -mt-20 flex min-h-[94vh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
      <AnimatedAurora variant="hero" />
      <ParticleField density={30} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & CTAs */}
          <div className="relative lg:col-span-6">
            {/* Soft radial glow behind headline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-10 h-64 w-64 rounded-full bg-[#8B5CF6]/30 blur-[90px]"
            />

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/6 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22D3EE]" />
              </span>
              <span className="text-xs font-semibold tracking-widest text-slate-200 uppercase">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:leading-[1.08]">
              {t.hero.headlinePrefix}{' '}
              <span className="animated-gradient-text block sm:inline">
                {t.hero.headlineHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.hero.supportingParagraph}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onBookCall}
                className="animated-gradient-btn group inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(34,211,238,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/6 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22D3EE]/60 hover:bg-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                {t.hero.secondaryCta}
              </a>
            </div>

            {/* 3 Concise Trust Statements */}
            <ul
              aria-label="Core service principles"
              className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3"
            >
              {t.hero.trustStatements.map((statement) => (
                <li
                  key={statement}
                  className="flex items-center gap-2.5 text-xs font-medium text-slate-200 sm:text-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{statement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Layered Floating AI Workflow Canvas */}
          <div className="lg:col-span-6">
            <div
              role="region"
              aria-label="Interactive-style AI workflow visualization"
              className="luminous-border-card relative rounded-3xl p-5 shadow-[0_25px_70px_rgba(8,11,26,0.85)] sm:p-7"
            >
              {/* Ambient inner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-[#8B5CF6]/25 via-[#22D3EE]/20 to-[#EC4899]/25 blur-3xl"
              />

              {/* Top System Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                    {lang === 'bn' ? 'লাইভ অপারেশনস অর্কেস্ট্রেটর' : 'Live Operations Orchestrator'}
                  </span>
                </div>
                <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-0.5 text-[11px] font-medium text-[#22D3EE]">
                  {lang === 'bn' ? 'স্বয়ংক্রিয় সিস্টেম ফ্লো' : 'Illustrative System Flow'}
                </span>
              </div>

              {/* SVG Glowing Connection Paths Behind Cards */}
              <div className="relative z-10 mt-6">
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
                  viewBox="0 0 500 370"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="heroLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.7" />
                      <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#EC4899" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 130 55 C 250 55, 250 140, 370 140 C 250 140, 250 230, 130 230 C 250 230, 250 320, 370 320"
                    stroke="url(#heroLineGrad)"
                    strokeWidth="2"
                    strokeOpacity="0.35"
                  />
                  <path
                    d="M 130 55 C 250 55, 250 140, 370 140 C 250 140, 250 230, 130 230 C 250 230, 250 320, 370 320"
                    stroke="url(#heroLineGrad)"
                    strokeWidth="2.5"
                    className="animate-signal-path"
                  />
                </svg>

                {/* Layered Floating Nodes */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {/* Panel 1 */}
                  <div className="animate-float-slow rounded-2xl border border-white/15 bg-[#080B1A]/85 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#22D3EE] uppercase">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? '০১ · ইনকামিং রিকোয়েস্ট' : '01 · Incoming Lead'}</span>
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      {lang === 'bn' ? 'ওয়েব / হোয়াটসঅ্যাপ / ক্লিনিক ইনটেক' : 'Web Form Inquiry Captured'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {lang === 'bn'
                        ? 'রিয়েল-টাইমে ডাটা ভেরিফাই ও লগ করা হয়'
                        : 'Payload received & schema verified in real time'}
                    </p>
                  </div>

                  {/* Panel 2 */}
                  <div className="animate-float-delayed rounded-2xl border border-[#8B5CF6]/40 bg-[#131136]/85 p-4 backdrop-blur-xl sm:mt-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8B5CF6] uppercase">
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? '০২ · এআই প্রসেসিং' : '02 · AI Processing'}</span>
                      </span>
                      <span className="rounded-full bg-[#8B5CF6]/20 px-2 py-0.5 text-[10px] font-semibold text-[#C4B5FD]">
                        {lang === 'bn' ? 'হাইব্রিড এআই' : 'Enriched'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      {lang === 'bn' ? 'বাংলা / Banglish এআই ও OCR' : 'Classification & Deduplication'}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {lang === 'bn'
                        ? 'অর্ডার কনফার্ম, লিড স্কোরিং ও রিপোর্ট প্রসেস'
                        : 'Intent scored, fields normalized & checked by rules'}
                    </p>
                  </div>

                  {/* Panel 3 */}
                  <div className="animate-float-delayed rounded-2xl border border-[#3B82F6]/35 bg-[#080B1A]/85 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#60A5FA] uppercase">
                        <Database className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? '০৩ · ডাটাবেস ও সিআরএম' : '03 · CRM & DB Sync'}</span>
                      </span>
                      <span className="rounded-full bg-[#3B82F6]/20 px-2 py-0.5 text-[10px] font-semibold text-[#93C5FD]">
                        Synced
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      {lang === 'bn' ? 'ইনভেন্টরি, বিলিং ও পাইপলাইন' : 'Pipeline & Contact Created'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {lang === 'bn'
                        ? 'ম্যানুয়াল কপি-পেস্ট ছাড়াই অটো আপডেট'
                        : 'Zero manual copy-pasting across tools'}
                    </p>
                  </div>

                  {/* Panel 4 */}
                  <div className="animate-float-slow rounded-2xl border border-[#EC4899]/35 bg-[#131136]/85 p-4 backdrop-blur-xl sm:mt-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F472B6] uppercase">
                        <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? '০৪ · অটো ডেলিভারি' : '04 · Automated Action'}</span>
                      </span>
                      <span className="rounded-full bg-[#EC4899]/20 px-2 py-0.5 text-[10px] font-semibold text-[#FBCFE8]">
                        {lang === 'bn' ? 'ভেরিফায়েড' : 'QA Verified'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      {lang === 'bn' ? 'হোয়াটসঅ্যাপ PDF ও ফলো-আপ' : 'Follow-Up & PDF Dispatch'}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {lang === 'bn'
                        ? 'ল্যাব রিপোর্ট, ইনভয়েস ও ট্র্যাকিং মেসেজ'
                        : 'Automated alerts with human-in-the-loop QA'}
                    </p>
                  </div>
                </div>

                {/* Panel 5: Full-Width Analytics Report Bar */}
                <div className="mt-4 rounded-2xl border border-white/15 bg-linear-to-r from-[#080B1A]/95 via-[#131136]/95 to-[#080B1A]/95 p-4 backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wider text-white uppercase">
                        {lang === 'bn'
                          ? '০৫ · রিয়েল-টাইম KPI ও এক্সিকিউটিভ রিপোর্ট'
                          : '05 · Analytics & Executive Report'}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {lang === 'bn' ? 'লাইভ অপারেশনাল টেলিমেট্রি' : 'Real-Time Operational Telemetry'}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-white/10 bg-white/4 p-2.5">
                      <p className="text-[11px] text-slate-400">
                        {lang === 'bn' ? 'সিস্টেম স্ট্যাটাস' : 'Workflow State'}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#22D3EE]">
                        {lang === 'bn' ? '২৪/৭ সচল' : 'Active & Monitored'}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/4 p-2.5">
                      <p className="text-[11px] text-slate-400">
                        {lang === 'bn' ? 'নিরাপত্তা' : 'Security'}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#C4B5FD]">
                        RBAC · AES-256
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/4 p-2.5">
                      <p className="text-[11px] text-slate-400">
                        {lang === 'bn' ? 'তত্ত্বাবধান' : 'Oversight'}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#F472B6]">
                        {lang === 'bn' ? 'হিউম্যান QA' : 'On-Loop QA'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Gradient Transition into Section A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-[#0D102B]"
      />
    </section>
  );
}