'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, Calendar } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import {
  legalConfig,
  legalUiLabels,
  privacyPolicySections,
  privacyPolicySectionsBn,
  termsOfServiceSections,
  termsOfServiceSectionsBn,
} from '@/config/legal';

interface LegalPageClientProps {
  type: 'privacy' | 'terms';
}

export function LegalPageClient({ type }: LegalPageClientProps) {
  const { lang } = useLanguage();
  const labels = legalUiLabels[lang];

  const isPrivacy = type === 'privacy';
  const sections = isPrivacy
    ? lang === 'bn'
      ? privacyPolicySectionsBn
      : privacyPolicySections
    : lang === 'bn'
    ? termsOfServiceSectionsBn
    : termsOfServiceSections;

  const badge = isPrivacy ? labels.privacyBadge : labels.termsBadge;
  const title = isPrivacy ? labels.privacyTitle : labels.termsTitle;
  const subtitle = isPrivacy ? labels.privacySubtitle : labels.termsSubtitle;

  return (
    <div className="min-h-screen bg-[#172B40] text-[#F8FAFC]">
      <Navbar />

      <main id="main-content" className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-linear-to-r from-[#536A8A]/20 via-[#526F8D]/15 to-[#287E83]/20 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="border-b border-white/10 pb-8">
            <Link
              href="/"
              className="inline-block text-xs font-semibold text-[#287E83] transition-colors hover:text-white"
            >
              {labels.backHome}
            </Link>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#287E83]/35 bg-[#287E83]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#287E83] uppercase">
              {isPrivacy ? (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{badge}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#287E83]" aria-hidden="true" />
                <strong className="text-slate-200">{labels.effectiveLabel}</strong>{' '}
                {legalConfig.placeholders.effectiveDate}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#B8C6D6]" aria-hidden="true" />
                <strong className="text-slate-200">{labels.updatedLabel}</strong>{' '}
                {legalConfig.placeholders.lastUpdatedDate}
              </span>
            </div>
          </div>

          {/* Content Grid: Table of Contents + Sections */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#0B0F26]/90 p-5 backdrop-blur-xl">
                <p className="text-xs font-bold tracking-wider text-[#287E83] uppercase">
                  {labels.tocTitle}
                </p>
                <ul className="mt-3.5 max-h-[65vh] space-y-2 overflow-y-auto pr-1 text-xs">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-slate-300 transition-colors hover:bg-white/5 hover:text-[#287E83]"
                      >
                        <span className="font-mono font-bold text-[#536A8A]">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Legal Sections */}
            <div className="space-y-8 lg:col-span-8">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0B0F26]/70 p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-[#536A8A]/20 px-2.5 py-0.5 font-mono text-xs font-bold text-[#B8C6D6]">
                      {section.number}
                    </span>
                    <h2 className="text-lg font-bold text-white sm:text-xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-l-2 border-[#287E83]/40 pl-4 text-sm leading-relaxed text-slate-300">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.closingParagraphs && section.closingParagraphs.length > 0 && (
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                      {section.closingParagraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}