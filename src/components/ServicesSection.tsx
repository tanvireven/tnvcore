'use client';

import React from 'react';
import {
  Workflow,
  UserCheck,
  Database,
  BarChart3,
  ArrowRight,
  Check,
} from 'lucide-react';
import { siteConfig, type ServiceItem } from '@/config/site';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'Workflow':
      return <Workflow className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'Database':
      return <Database className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />;
  }
}

function ServiceMiniVisual({ id }: { id: string }) {
  if (id === 'ai-workflow-automation') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Webhook Trigger</span>
          <span className="text-[#22D3EE]">Active Pipeline</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="rounded-md bg-[#8B5CF6]/20 px-2.5 py-1 text-xs font-semibold text-[#C4B5FD]">
            Form
          </span>
          <span className="h-0.5 flex-1 bg-linear-to-r from-[#8B5CF6] via-[#22D3EE] to-[#EC4899]" />
          <span className="rounded-md bg-[#22D3EE]/20 px-2.5 py-1 text-xs font-semibold text-[#22D3EE]">
            AI Router
          </span>
          <span className="h-0.5 flex-1 bg-linear-to-r from-[#22D3EE] to-[#3B82F6]" />
          <span className="rounded-md bg-[#3B82F6]/20 px-2.5 py-1 text-xs font-semibold text-[#93C5FD]">
            CRM + Slack
          </span>
        </div>
      </div>
    );
  }

  if (id === 'managed-virtual-assistance') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-200">SOP Verification Queue</span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            Human Checked
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-400">
          <div className="flex justify-between rounded bg-white/3 px-2.5 py-1">
            <span>Inbox &amp; Exception Triage</span>
            <span className="text-[#22D3EE]">Completed</span>
          </div>
          <div className="flex justify-between rounded bg-white/3 px-2.5 py-1">
            <span>Client Onboarding Pack</span>
            <span className="text-[#C4B5FD]">Standardized</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'crm-and-lead-operations') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-200">CRM Pipeline Hygiene</span>
          <span className="text-[11px] text-[#F472B6]">Zero Duplicates</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">Captured</p>
            <p className="font-bold text-white">100%</p>
          </div>
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">Enriched</p>
            <p className="font-bold text-[#22D3EE]">Verified</p>
          </div>
          <div className="rounded bg-white/4 p-1.5">
            <p className="text-slate-400">Follow-Up</p>
            <p className="font-bold text-[#F472B6]">Scheduled</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-[#080B1A]/80 p-3.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-200">Automated KPI Digest</span>
        <span className="text-[11px] text-[#60A5FA]">Weekly Sync</span>
      </div>
      <div className="mt-3 flex items-end gap-2 h-10 px-2">
        <div className="w-1/5 rounded-t bg-[#3B82F6]/50 h-4 transition-all group-hover:h-6" />
        <div className="w-1/5 rounded-t bg-[#8B5CF6]/60 h-6 transition-all group-hover:h-8" />
        <div className="w-1/5 rounded-t bg-[#22D3EE]/70 h-5 transition-all group-hover:h-9" />
        <div className="w-1/5 rounded-t bg-[#EC4899]/70 h-8 transition-all group-hover:h-10" />
        <div className="w-1/5 rounded-t bg-linear-to-t from-[#3B82F6] to-[#22D3EE] h-9" />
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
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
            Core Capabilities
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.services.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.services.subheadline}
          </p>
        </RevealOnScroll>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {siteConfig.services.items.map((service, index) => {
            const colSpan = service.featured ? 'lg:col-span-7' : 'lg:col-span-5';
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
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/6">
                            <ServiceIcon name={service.iconName} />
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
                      <ServiceMiniVisual id={service.id} />

                      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                        <span>Discuss This Solution</span>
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