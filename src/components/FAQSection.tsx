'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faq.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative overflow-hidden bg-[#080B1A] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
            Clarity &amp; Governance
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {siteConfig.faq.headline}
          </h2>
        </RevealOnScroll>

        <div className="mt-12 space-y-3.5">
          {siteConfig.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 60}>
                <div
                  className={`rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#8B5CF6]/60 bg-[#131136]/80 shadow-[0_0_30px_rgba(139,92,246,0.18)]'
                      : 'border-white/10 bg-white/3 hover:border-white/20'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-2xl"
                    >
                      <span
                        className={
                          isOpen ? 'animated-gradient-text' : 'text-white'
                        }
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 text-[#22D3EE]'
                            : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-slate-300">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}