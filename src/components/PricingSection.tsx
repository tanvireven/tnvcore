'use client';

import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';

interface PricingSectionProps {
  onSelectTier: (tierSelection: string) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  const handleSelect = (tierName: string) => {
    const mappedOption =
      tierName === 'Workflow Sprint'
        ? 'Workflow Sprint ($199 Pilot)'
        : 'Managed Operations Retainer';
    onSelectTier(mappedOption);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-20 relative overflow-hidden bg-linear-to-b from-[#050713] via-[#111338] to-[#080B1A] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Transparent Engagement Models</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.pricing.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {siteConfig.pricing.subheadline}
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {siteConfig.pricing.tiers.map((tier, idx) => (
            <RevealOnScroll key={tier.id} delayMs={idx * 120}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${
                  tier.highlighted
                    ? 'border-2 border-[#22D3EE] bg-[#131136]/90 shadow-[0_0_50px_rgba(34,211,238,0.22)]'
                    : 'luminous-border-card'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    {tier.badge && (
                      <span className="rounded-full bg-linear-to-r from-[#8B5CF6] to-[#22D3EE] px-3 py-1 text-[11px] font-bold text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-3xl font-extrabold text-white">
                    {tier.billingPeriod}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {tier.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => handleSelect(tier.name)}
                    className={`w-full rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      tier.highlighted
                        ? 'animated-gradient-btn text-white shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:shadow-[0_0_35px_rgba(34,211,238,0.65)]'
                        : 'border border-white/15 bg-white/6 text-white hover:border-[#22D3EE]/50 hover:bg-white/12'
                    }`}
                  >
                    {siteConfig.pricing.ctaLabel}
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-slate-400">
          {siteConfig.pricing.disclaimer}
        </p>
      </div>
    </section>
  );
}