'use client';

import React from 'react';
import { Clock, Unplug, FileSpreadsheet, Sparkles } from 'lucide-react';
import { siteConfig, type ProblemItem } from '@/config/site';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';

function ProblemIcon({ name }: { name: ProblemItem['iconName'] }) {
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
            <span>The Operational Bottleneck</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.problems.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.problems.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3">
          {siteConfig.problems.items.map((item, idx) => (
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
                      TNVCore Resolution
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