'use client';

import React from 'react';
import {
  Workflow,
  Stethoscope,
  Layers,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'healthcare-web-suite':
      return <Stethoscope className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'custom-enterprise-saas':
      return <Layers className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
    default:
      return <Workflow className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
  }
}

function ServiceMiniVisual({ id, lang }: { id: string; lang: Lang }) {
  if (id === 'healthcare-web-suite') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-200">
            {lang === 'bn' ? 'ক্লিনিক ও ল্যাব অটোমেশন' : 'Clinic & Lab Automation'}
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            {lang === 'bn' ? 'অটো WhatsApp PDF' : 'Auto WhatsApp PDF'}
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-400">
          <div className="flex justify-between rounded bg-white/3 px-2.5 py-1">
            <span>
              {lang === 'bn' ? 'অনলাইন সিরিয়াল ও ডিজিটাল প্রেসক্রিপশন' : 'Online Serial & Digital Rx'}
            </span>
            <span className="text-[#22D3EE]">
              {lang === 'bn' ? 'সক্রিয়' : 'Active'}
            </span>
          </div>
          <div className="flex justify-between rounded bg-white/3 px-2.5 py-1">
            <span>
              {lang === 'bn' ? 'বিলিং, ডাক্তার কমিশন ও ফার্মেসি স্টক' : 'Billing, Commissions & Pharmacy'}
            </span>
            <span className="text-[#C4B5FD]">
              {lang === 'bn' ? 'রিয়েল-টাইম' : 'Real-Time'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'custom-enterprise-saas') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
            <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'এন্টারপ্রাইজ সিকিউরিটি ও আর্কিটেকচার' : 'Enterprise Security & Architecture'}
            </span>
          </span>
          <span className="text-[11px] text-[#F472B6]">Next.js · Python</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">{lang === 'bn' ? 'অ্যাক্সেস' : 'Access'}</p>
            <p className="font-bold text-white">RBAC</p>
          </div>
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">{lang === 'bn' ? 'এনক্রিপশন' : 'Encryption'}</p>
            <p className="font-bold text-[#22D3EE]">AES-256</p>
          </div>
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">{lang === 'bn' ? 'ব্যাকআপ' : 'Backup'}</p>
            <p className="font-bold text-[#F472B6]">
              {lang === 'bn' ? 'দৈনিক ক্লাউড' : 'Daily Cloud'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Default: ai-workflow-automation
  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>
          {lang === 'bn' ? '২৪/৭ বাংলা, ইংরেজি ও Banglish এআই' : '24/7 Multilingual AI + KPI Pipeline'}
        </span>
        <span className="text-[#22D3EE]">
          {lang === 'bn' ? 'সচল পাইপলাইন' : 'Active Pipeline'}
        </span>
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <span className="rounded-md bg-[#8B5CF6]/20 px-2.5 py-1 text-xs font-semibold text-[#C4B5FD]">
          {lang === 'bn' ? 'ওয়েব / FB / WA' : 'Web / CRM'}
        </span>
        <span className="h-0.5 flex-1 bg-linear-to-r from-[#8B5CF6] via-[#22D3EE] to-[#EC4899]" />
        <span className="rounded-md bg-[#22D3EE]/20 px-2.5 py-1 text-xs font-semibold text-[#22D3EE]">
          {lang === 'bn' ? 'এআই এজেন্ট' : 'AI Agent'}
        </span>
        <span className="h-0.5 flex-1 bg-linear-to-r from-[#22D3EE] to-[#3B82F6]" />
        <span className="rounded-md bg-[#3B82F6]/20 px-2.5 py-1 text-xs font-semibold text-[#93C5FD]">
          {lang === 'bn' ? 'KPI ড্যাশবোর্ড' : 'KPI Dashboard'}
        </span>
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { lang, t } = useLanguage();

  const handleDiscuss = (title: string) => {
    onSelectService(title);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 relative overflow-hidden bg-[#080B1A] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-band-1 pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
            {lang === 'bn' ? 'আমাদের প্রধান সেবাসমূহ' : 'Core Capabilities'}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {lang === 'bn'
              ? 'আধুনিক এআই, হেলথকেয়ার এবং এন্টারপ্রাইজ সফটওয়্যার'
              : 'Built for Real Operational Impact.'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {lang === 'bn'
              ? 'দেশীয় হাসপাতাল-ক্লিনিক, এফ-কমার্স ও এসএমই এবং আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য তিনটি বিশেষায়িত সলিউশন।'
              : 'Three focused engineering pillars combining AI workflow automation, healthcare web systems, and custom enterprise SaaS.'}
          </p>
        </RevealOnScroll>

        {/* 3-Pillar Bento Grid (Top 2 cards side-by-side, 3rd card full-width anchor) */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {t.services.map((service, index) => {
            const colSpan = service.featured ? 'lg:col-span-6' : 'lg:col-span-12';
            const isFullWidth = !service.featured;

            return (
              <RevealOnScroll
                key={service.id}
                delayMs={index * 100}
                className={colSpan}
              >
                <GradientBorderCard className="h-full p-7 sm:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/6">
                            <ServiceIcon id={service.id} />
                          </div>
                          <div>
                            <span
                              className={`inline-block bg-linear-to-r ${service.accentGradient} bg-clip-text text-[11px] font-bold tracking-wider text-transparent uppercase`}
                            >
                              {service.badge}
                            </span>
                            <h3 className="text-xl font-bold text-white sm:text-2xl">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {service.description}
                      </p>

                      {/* Interactive Service Visual */}
                      <ServiceMiniVisual id={service.id} lang={lang} />

                      <ul
                        className={`mt-6 grid grid-cols-1 gap-2.5 ${
                          isFullWidth ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'
                        }`}
                      >
                        {service.examples.map((example) => (
                          <li
                            key={example}
                            className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                              aria-hidden="true"
                            />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => handleDiscuss(service.title)}
                        className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] transition-colors hover:text-white focus:outline-none focus-visible:underline"
                      >
                        <span>
                          {lang === 'bn'
                            ? 'এই সার্ভিস নিয়ে কথা বলুন'
                            : 'Discuss This Solution'}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </GradientBorderCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}