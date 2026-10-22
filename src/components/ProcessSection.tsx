'use client';

import React from 'react';
import { siteConfig } from '@/config/site';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';

export function ProcessSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 relative overflow-hidden bg-linear-to-b from-[#080B1A] via-[#101432] to-[#080B1A] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
            Execution Roadmap
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.process.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {siteConfig.process.subheadline}
          </p>
        </RevealOnScroll>

        <div className="relative mt-16">
          {/* Luminous Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-12 left-12 hidden h-0.5 bg-linear-to-r from-[#22D3EE] via-[#8B5CF6] to-[#EC4899] opacity-45 lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {siteConfig.process.steps.map((step, idx) => (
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
                      Phase {step.stepNumber}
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