'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

interface HeroSectionProps {
  onBookCall: () => void;
}

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const capabilityItems =
    lang === 'bn'
      ? [
          'AI ওয়ার্কফ্লো অটোমেশন',
          'হেলথকেয়ার ওয়েব স্যুট',
          'বাংলা ও Banglish AI এজেন্ট',
          'রিয়েল-টাইম KPI ড্যাশবোর্ড',
          'কাস্টম এন্টারপ্রাইজ সফটওয়্যার',
          'মানব তত্ত্বাবধানে ডেলিভারি',
        ]
      : [
          'AI Workflow Automation',
          'Healthcare Web Suite',
          'Bangla & Banglish AI Agents',
          'Real-Time KPI Dashboards',
          'Custom Enterprise Software',
          'Human-Supervised Delivery',
        ];

  return (
    <>
      <section className="relative overflow-hidden bg-[#F1F6F8] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(14,116,144,0.08),transparent_38%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase sm:text-sm">
                {t.hero.eyebrow}
              </p>
              <h1 className="mt-5 max-w-4xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-[#172033] sm:text-6xl xl:text-7xl">
                {t.hero.headlinePrefix}{' '}
                <span className="text-[#0E7490]">{t.hero.headlineHighlight}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#465264] sm:text-lg">
                {t.hero.supportingParagraph}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onBookCall}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0E7490] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#155E75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-[#D8D4CB] bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#172033] transition-colors hover:border-[#0E7490] hover:text-[#0E7490] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:justify-self-end lg:mr-2">
              <div
                aria-hidden="true"
                className="absolute top-1 right-0 h-[78%] w-[78%] rounded-[1.75rem] border border-[#0E7490]/20 bg-[#E6F0EF] sm:top-0 sm:right-1"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-2 h-24 w-24 rounded-full bg-[#B9D9D4]/50 blur-2xl"
              />
              <div className="relative ml-auto w-[94%] rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_24px_70px_-38px_rgba(23,32,51,0.42)]">
                <div className="relative aspect-[1.15] overflow-hidden rounded-[1.25rem] bg-[#E6F0EF]">
                  <Image
                    src="/images/hero-team.jpg"
                    alt={
                      lang === 'bn'
                        ? 'একটি টিম একসঙ্গে কাজের পরিকল্পনা করছে'
                        : 'A team collaborating around a laptop'
                    }
                    fill
                    preload
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 34vw, (min-width: 640px) 75vw, 94vw"
                    className="object-cover object-[center_68%]"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 left-0 flex items-center gap-2.5 rounded-xl border border-[#E6E0D6] bg-white/95 px-3.5 py-3 shadow-[0_14px_36px_-22px_rgba(23,32,51,0.5)] backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#0E7490]"
                />
                <span className="text-xs font-semibold text-[#344054]">
                  {lang === 'bn' ? 'আপনার ব্যবসা, আমাদের প্রযুক্তি' : 'Your Business, Our Technology'}
                </span>
              </div>
            </div>
          </div>

          <ul
            aria-label="Core service principles"
            className="mt-14 grid max-w-5xl gap-4 border-t border-[#DDE5E7] pt-6 sm:grid-cols-3 sm:gap-6 lg:mt-16"
          >
            {t.hero.trustStatements.map((statement) => (
              <li
                key={statement}
                className="flex items-center gap-2.5 text-xs font-medium text-[#465264] sm:text-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#0E7490]"
                  aria-hidden="true"
                />
                <span>{statement}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-label={lang === 'bn' ? 'আমাদের সক্ষমতা' : 'Our capabilities'}
        className="border-y border-[#E6E0D6] bg-white/85"
      >
        <p className="sr-only">{capabilityItems.join(' · ')}</p>
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 sm:px-8 lg:px-10">
          <span
            aria-hidden="true"
            className="hidden shrink-0 border-r border-[#D8D4CB] pr-5 text-[10px] font-semibold tracking-[0.14em] text-[#0E7490] uppercase md:block"
          >
            {lang === 'bn' ? 'আমাদের কাজ' : 'What we build'}
          </span>
          <div className="capability-marquee min-w-0 flex-1" aria-hidden="true">
            <div
              className={`capability-marquee-track${isMarqueePaused ? ' is-paused' : ''}`}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className={`capability-marquee-copy flex shrink-0 items-center${
                    copy === 1 ? ' capability-marquee-copy--duplicate' : ''
                  }`}
                >
                  {capabilityItems.map((item) => (
                    <span
                      key={item}
                      className="flex shrink-0 items-center gap-3 px-5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                      <span className="text-xs font-semibold tracking-[0.1em] text-[#526174] uppercase">
                        {item}
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="capability-marquee-controls flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8D4CB] text-[#526174] transition-colors hover:border-[#0E7490] hover:bg-[#EAF3F3] hover:text-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
            aria-label={
              isMarqueePaused
                ? lang === 'bn'
                  ? 'চলমান তালিকা আবার চালু করুন'
                  : 'Resume capabilities ticker'
                : lang === 'bn'
                  ? 'চলমান তালিকা থামান'
                  : 'Pause capabilities ticker'
            }
            aria-pressed={isMarqueePaused}
            onClick={() => setIsMarqueePaused((paused) => !paused)}
          >
            {isMarqueePaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </section>
    </>
  );
}
