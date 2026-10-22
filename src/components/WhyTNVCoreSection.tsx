'use client';

import React from 'react';
import { ShieldCheck, FileCheck2, Wrench, Activity } from 'lucide-react';
import { siteConfig, type DifferentiatorItem } from '@/config/site';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';

function DifferentiatorIcon({ name }: { name: DifferentiatorItem['iconName'] }) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />;
    case 'FileCheck2':
      return <FileCheck2 className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />;
    case 'Activity':
      return <Activity className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />;
  }
}

export function WhyTNVCoreSection() {
  return (
    <section
      id="why-tnvcore"
      className="scroll-mt-20 relative overflow-hidden bg-[#050713] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="aurora-band-1 pointer-events-none absolute top-1/4 left-1/3 h-96 w-96 rounded-full opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Editorial Typography + Animated Orbital Core Visual */}
          <RevealOnScroll className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
              Why TNVCore
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              {siteConfig.whyTnvCore.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {siteConfig.whyTnvCore.subheadline}
            </p>

            {/* Abstract Animated Human + AI Core SVG */}
            <div className="mt-10 flex items-center justify-center rounded-3xl border border-white/10 bg-[#080B1A]/90 p-8">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <div className="animate-pulse-glow absolute inset-0 rounded-full bg-linear-to-tr from-[#8B5CF6]/30 via-[#22D3EE]/25 to-[#EC4899]/30 blur-2xl" />
                <svg
                  className="h-full w-full"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="#8B5CF6"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="58"
                    stroke="#22D3EE"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="34"
                    stroke="#EC4899"
                    strokeOpacity="0.6"
                    strokeWidth="2"
                  />
                  <circle cx="100" cy="18" r="5" fill="#8B5CF6" />
                  <circle cx="158" cy="100" r="5" fill="#22D3EE" />
                  <circle cx="42" cy="100" r="5" fill="#EC4899" />
                  <circle cx="100" cy="100" r="14" fill="#22D3EE" fillOpacity="0.25" />
                  <circle cx="100" cy="100" r="6" fill="#FFFFFF" />
                </svg>
                <span className="pointer-events-none absolute bottom-2 text-[11px] font-bold tracking-widest text-slate-300 uppercase">
                  AI Speed · Human Judgment
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: 4 Differentiator Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {siteConfig.whyTnvCore.items.map((item, idx) => (
              <RevealOnScroll key={item.title} delayMs={idx * 100}>
                <GradientBorderCard className="h-full p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                    <DifferentiatorIcon name={item.iconName} />
                  </div>
                  <p className="mt-5 text-[11px] font-bold tracking-wider text-[#22D3EE] uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </GradientBorderCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}