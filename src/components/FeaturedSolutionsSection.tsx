'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';
import type { ContactFormValues } from '@/lib/validations/contact';

interface FeaturedSolution {
  category: string;
  title: string;
  description: string;
  features: string[];
  monthlyPrice: string;
  setupPrice: string;
  cta: string;
  service: ContactFormValues['service'];
}

const featuredSolutions: Record<Lang, { heading: string; description: string; pricingLink: string; items: FeaturedSolution[] }> = {
  en: {
    heading: 'Start with the solution your team needs.',
    description:
      'Straightforward starting points for common operational challenges. Each project is scoped around your workflows and existing tools.',
    pricingLink: 'Compare pricing',
    items: [
      {
        category: 'Healthcare operations',
        title: 'Clinic management suite',
        description:
          'Bring appointments, prescriptions, lab reports, billing, and pharmacy stock into one practical workflow.',
        features: [
          'Online appointments and digital prescriptions',
          'WhatsApp and email PDF report delivery',
          'Billing, doctor commissions, and pharmacy stock',
        ],
        monthlyPrice: 'Tk 9,500 / month',
        setupPrice: 'One-time setup: Tk 35,000',
        cta: 'Request a clinic demo',
        service: 'General Discovery Inquiry',
      },
      {
        category: 'Customer operations',
        title: 'Multilingual AI agent',
        description:
          'Support sales and service across web, Facebook, and WhatsApp with connected order and fulfillment workflows.',
        features: [
          'Bangla, English, and Banglish replies',
          'Order capture, invoice, and stock sync',
          'Courier booking and tracking updates',
        ],
        monthlyPrice: 'Tk 2,000 / month',
        setupPrice: 'One-time setup: Tk 5,000',
        cta: 'Discuss an AI agent',
        service: 'AI Workflow Automation',
      },
      {
        category: 'Business intelligence',
        title: 'Executive KPI dashboards',
        description:
          'Unify spreadsheet, POS, and CRM data into clear views of sales, cash flow, and operational performance.',
        features: [
          'Automated sync across spreadsheets, POS, and CRM',
          'Daily, weekly, and monthly KPI reporting',
          'Role-based access and human quality checks',
        ],
        monthlyPrice: '$333 / month',
        setupPrice: 'Custom B2B project: $1,125',
        cta: 'Scope your project',
        service: 'Reporting and Business Intelligence',
      },
    ],
  },
  bn: {
    heading: 'আপনার টিমের প্রয়োজনীয় সমাধান দিয়ে শুরু করুন।',
    description:
      'পরিচিত অপারেশনাল সমস্যার জন্য সহজ ও পরিষ্কার শুরুর পথ। আপনার কাজের ধরন এবং বিদ্যমান টুল অনুযায়ী প্রতিটি প্রজেক্টের পরিধি নির্ধারণ করা হয়।',
    pricingLink: 'প্রাইসিং তুলনা করুন',
    items: [
      {
        category: 'হেলথকেয়ার অপারেশন',
        title: 'ক্লিনিক ম্যানেজমেন্ট স্যুট',
        description:
          'অ্যাপয়েন্টমেন্ট, প্রেসক্রিপশন, ল্যাব রিপোর্ট, বিলিং ও ফার্মেসির স্টককে একটি কার্যকর ওয়ার্কফ্লোতে আনুন।',
        features: [
          'অনলাইন অ্যাপয়েন্টমেন্ট ও ডিজিটাল প্রেসক্রিপশন',
          'হোয়াটসঅ্যাপ ও ইমেইলে PDF রিপোর্ট ডেলিভারি',
          'বিলিং, ডাক্তার কমিশন ও ফার্মেসি স্টক',
        ],
        monthlyPrice: '৳৯,৫০০ / মাস',
        setupPrice: 'এককালীন সেটআপ: ৳৩৫,০০০',
        cta: 'ক্লিনিক ডেমো দেখুন',
        service: 'General Discovery Inquiry',
      },
      {
        category: 'কাস্টমার অপারেশন',
        title: 'বহুভাষিক AI এজেন্ট',
        description:
          'ওয়েব, ফেসবুক ও হোয়াটসঅ্যাপে সেলস ও সার্ভিসের পাশাপাশি অর্ডার এবং ডেলিভারি ওয়ার্কফ্লো যুক্ত করুন।',
        features: [
          'বাংলা, ইংরেজি ও Banglish-এ উত্তর',
          'অর্ডার, ইনভয়েস ও স্টক সিঙ্ক',
          'কুরিয়ার বুকিং ও ট্র্যাকিং আপডেট',
        ],
        monthlyPrice: '৳২,০০০ / মাস',
        setupPrice: 'এককালীন সেটআপ: ৳৫,০০০',
        cta: 'AI এজেন্ট নিয়ে কথা বলুন',
        service: 'AI Workflow Automation',
      },
      {
        category: 'বিজনেস ইন্টেলিজেন্স',
        title: 'এক্সিকিউটিভ KPI ড্যাশবোর্ড',
        description:
          'স্প্রেডশিট, POS ও CRM-এর তথ্য একত্র করে বিক্রি, ক্যাশ-ফ্লো ও কাজের অগ্রগতির পরিষ্কার চিত্র পান।',
        features: [
          'স্প্রেডশিট, POS ও CRM-এ অটোমেটেড সিঙ্ক',
          'দৈনিক, সাপ্তাহিক ও মাসিক KPI রিপোর্ট',
          'রোল-ভিত্তিক অ্যাক্সেস ও হিউম্যান QA',
        ],
        monthlyPrice: '$333 / মাস',
        setupPrice: 'কাস্টম B2B প্রজেক্ট: $1,125',
        cta: 'প্রজেক্টের পরিধি ঠিক করুন',
        service: 'Reporting and Business Intelligence',
      },
    ],
  },
};

interface FeaturedSolutionsSectionProps {
  onSelectService?: (service: ContactFormValues['service']) => void;
}

export function FeaturedSolutionsSection({
  onSelectService,
}: FeaturedSolutionsSectionProps) {
  const { lang } = useLanguage();
  const content = featuredSolutions[lang];

  const requestSolution = (service: ContactFormValues['service']) => {
    onSelectService?.(service);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="featured-solutions-heading"
      className="scroll-mt-20 bg-[#EEF4F7] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase">
              {lang === 'bn' ? 'বিশেষায়িত সমাধান' : 'Featured solutions'}
            </p>
            <h2
              id="featured-solutions-heading"
              className="mt-3 max-w-3xl text-3xl font-medium tracking-tight text-[#172033] sm:text-5xl"
            >
              {content.heading}
            </h2>
          </div>
          <p className="max-w-2xl border-l-2 border-[#0E7490]/30 pl-5 text-base leading-relaxed text-[#526174] sm:text-lg lg:col-span-5">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {content.items.map((solution, index) => (
            <article
              key={solution.title}
              className="card-hover flex h-full flex-col rounded-2xl border border-[#E6E0D6] bg-white p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold tracking-wide text-[#0E7490] uppercase">
                  {solution.category}
                </p>
                <span className="text-xs font-medium tracking-widest text-[#98A2B3]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#172033] sm:text-2xl">
                {solution.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                {solution.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#E6E0D6] pt-5">
                {solution.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm leading-relaxed text-[#40516A]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <div className="border-t border-[#E6E0D6] pt-5">
                  <p className="text-lg font-semibold text-[#172033]">
                    {solution.monthlyPrice}
                  </p>
                  <p className="mt-1 text-xs text-[#687486]">
                    {solution.setupPrice}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => requestSolution(solution.service)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E7490] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#155E75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
                >
                  {solution.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#pricing"
                  className="mt-3 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-[#40516A] transition-colors hover:text-[#0E7490]"
                >
                  {content.pricingLink}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
