'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUp,
  FileText,
  Scale,
  AlertTriangle,
  List,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import type { LegalSection } from '@/config/legal';

interface LegalDocumentLayoutProps {
  badge: string;
  bnBadge?: string;
  title: string;
  bnTitle?: string;
  subtitle: string;
  bnSubtitle?: string;
  effectiveDate: string;
  lastUpdatedDate: string;
  alternateLinkHref: string;
  alternateLinkLabel: string;
  bnAlternateLinkLabel?: string;
  sections: LegalSection[];
  bnSections?: LegalSection[];
}

function renderWithHighlightedPlaceholders(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, index) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <code
          key={index}
          className="mx-0.5 rounded border border-amber-400/50 bg-amber-500/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-amber-200"
        >
          {part}
        </code>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function LegalDocumentLayout({
  badge,
  bnBadge,
  title,
  bnTitle,
  subtitle,
  bnSubtitle,
  effectiveDate,
  lastUpdatedDate,
  alternateLinkHref,
  alternateLinkLabel,
  bnAlternateLinkLabel,
  sections,
  bnSections,
}: LegalDocumentLayoutProps) {
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const activeBadge = isBn && bnBadge ? bnBadge : badge;
  const activeTitle = isBn && bnTitle ? bnTitle : title;
  const activeSubtitle = isBn && bnSubtitle ? bnSubtitle : subtitle;
  const activeAlternateLabel =
    isBn && bnAlternateLinkLabel ? bnAlternateLinkLabel : alternateLinkLabel;
  const activeSections = isBn && bnSections ? bnSections : sections;

  // Only display the amber review notice if a bracketed [PLACEHOLDER] still exists
  const hasUnresolvedPlaceholders = useMemo(() => {
    const bracketRegex = /\[[^\]]+\]/;
    if (
      bracketRegex.test(effectiveDate) ||
      bracketRegex.test(lastUpdatedDate)
    ) {
      return true;
    }
    return activeSections.some(
      (sec) =>
        sec.paragraphs.some((p) => bracketRegex.test(p)) ||
        (sec.bullets && sec.bullets.some((b) => bracketRegex.test(b))) ||
        (sec.closingParagraphs &&
          sec.closingParagraphs.some((cp) => bracketRegex.test(cp)))
    );
  }, [effectiveDate, lastUpdatedDate, activeSections]);

  return (
    <div id="top" className="min-h-screen bg-[#080B1A] text-[#F8FAFC]">
      <Navbar />

      {/* Restrained Atmospheric Header */}
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#111338] via-[#0B0F26] to-[#080B1A] pt-12 pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-[520px] rounded-full bg-gradient-to-r from-[#8B5CF6]/20 via-[#3B82F6]/20 to-[#22D3EE]/20 blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>
                {isBn ? 'TNVCore হোম পেজে ফিরে যান' : 'Back to TNVCore Home'}
              </span>
            </Link>

            <Link
              href={alternateLinkHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3.5 py-2 text-xs font-semibold text-[#C4B5FD] transition-colors hover:border-[#22D3EE] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeAlternateLabel}</span>
            </Link>
          </div>

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeBadge}</span>
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {activeTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {activeSubtitle}
            </p>

            {/* Effective & Last Updated Metadata */}
            <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#050711]/80 p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold tracking-wider text-slate-400 uppercase">
                  {isBn ? 'কার্যকর তারিখ (Effective Date)' : 'Effective Date'}
                </dt>
                <dd className="mt-1 font-medium text-slate-200">
                  {renderWithHighlightedPlaceholders(effectiveDate)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold tracking-wider text-slate-400 uppercase">
                  {isBn ? 'সর্বশেষ হালনাগাদ (Last Updated)' : 'Last Updated'}
                </dt>
                <dd className="mt-1 font-medium text-slate-200">
                  {renderWithHighlightedPlaceholders(lastUpdatedDate)}
                </dd>
              </div>
            </dl>

            {/* Only renders if an unresolved [PLACEHOLDER] exists */}
            {hasUnresolvedPlaceholders && (
              <div
                role="note"
                className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-amber-200">
                    Configuration &amp; Legal Review Notice
                  </p>
                  <p className="mt-0.5 text-amber-100/90">
                    Items highlighted in amber brackets (configured in{' '}
                    <code className="font-mono text-amber-200">src/config/legal.ts</code>)
                    mark operational, billing, and jurisdictional parameters that must be
                    confirmed before formal publication.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Table of Contents Grid */}
      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Table of Contents Sidebar */}
          <aside className="lg:col-span-4">
            <nav
              aria-label={isBn ? 'সূচিপত্র' : 'Table of Contents'}
              className="rounded-2xl border border-white/10 bg-[#0B0F26]/90 p-5 backdrop-blur-md lg:sticky lg:top-24"
            >
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                <List className="h-4 w-4" aria-hidden="true" />
                <span>{isBn ? 'সূচিপত্র' : 'Table of Contents'}</span>
              </div>

              <ol className="mt-3 max-h-[65vh] space-y-1.5 overflow-y-auto pr-1 text-xs">
                {activeSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="group flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#8B5CF6] group-hover:text-[#22D3EE]">
                        {sec.number}.
                      </span>
                      <span className="leading-snug">{sec.title}</span>
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-4 border-t border-white/10 pt-3">
                <a
                  href="#top"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? 'উপরে ফিরে যান' : 'Back to Top'}</span>
                </a>
              </div>
            </nav>
          </aside>

          {/* Document Body */}
          <div className="lg:col-span-8">
            <div className="max-w-3xl space-y-10">
              {activeSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0B0F26]/65 p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/20 font-mono text-xs font-bold text-[#C4B5FD]">
                      {section.number}
                    </span>
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{renderWithHighlightedPlaceholders(p)}</p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1 pl-1">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                            />
                            <span>{renderWithHighlightedPlaceholders(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.closingParagraphs &&
                      section.closingParagraphs.map((cp, i) => (
                        <p key={i} className="pt-1">
                          {renderWithHighlightedPlaceholders(cp)}
                        </p>
                      ))}
                  </div>

                  <div className="mt-6 flex justify-end border-t border-white/5 pt-3">
                    <a
                      href="#top"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-[#22D3EE] focus:outline-none focus-visible:underline"
                    >
                      <ArrowUp className="h-3 w-3" aria-hidden="true" />
                      <span>{isBn ? 'উপরে ফিরে যান' : 'Back to Top'}</span>
                    </a>
                  </div>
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