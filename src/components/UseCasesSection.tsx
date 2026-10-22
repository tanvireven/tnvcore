'use client';

import React from 'react';
import { Building2, Layers } from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';

export function UseCasesSection() {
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
            <span>Tailored Industry Solutions</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.useCases.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {siteConfig.useCases.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {siteConfig.useCases.items.map((useCase, idx) => (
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
                          Automated + Human Process
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {useCase.process}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold tracking-wider text-[#C4B5FD] uppercase">
                          Operational Outcome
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
                      <span>Active Workflow Modules:</span>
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