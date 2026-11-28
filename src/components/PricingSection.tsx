'use client';

import React, { useState } from 'react';
import { Check, Sparkles, MapPin, Globe2, ShieldCheck } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';
import type { ContactFormValues } from '@/lib/validations/contact';

type MarketRegion = 'bd' | 'intl';

interface PricingTierItem {
  id: string;
  targetAudience: string;
  name: string;
  mainPrice: string;
  billingCycle: string;
  setupLabel: string;
  description: string;
  deliverables: string[];
  highlighted?: boolean;
  badge?: string;
  mappedService: ContactFormValues['service'];
}

const pricingData: Record<
  MarketRegion,
  Record<
    Lang,
    {
      eyebrow: string;
      headline: string;
      subheadline: string;
      ctaLabel: string;
      disclaimer: string;
      tiers: PricingTierItem[];
    }
  >
> = {
  bd: {
    bn: {
      eyebrow: 'স্বচ্ছ ও সাশ্রয়ী প্যাকেজসমূহ',
      headline: 'বাংলাদেশের ব্যবসার জন্য নির্ধারিত প্যাকেজ ও মূল্য',
      subheadline:
        'এফ-কমার্স, এসএমই এবং জেলা-উপজেলা পর্যায়ের প্রাইভেট ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য সাশ্রয়ী সলিউশন।',
      ctaLabel: 'এই প্যাকেজটি বেছে নিন',
      disclaimer:
        '*Healthcare Web Suite-এর মাসিক ৳৯,৫০০ ফির মধ্যে ৳৮,০০০ মূল ক্লাউড সাবস্ক্রিপশন এবং ৳১,৫০০ হোয়াটসঅ্যাপ ও SMS ল্যাব রিপোর্ট ডেলিভারি বান্ডেল অন্তর্ভুক্ত। বড় হাসপাতাল বা কাস্টম ERP-এর ক্ষেত্রে প্রয়োজন অনুযায়ী কোটেশন দেওয়া হয়।',
      tiers: [
        {
          id: 'starter-ai-bd',
          targetAudience: 'এফ-কমার্স ও অনলাইন শপ',
          name: 'Starter AI',
          mainPrice: '৳২,০০০',
          billingCycle: '/ মাস',
          setupLabel: 'এককালীন সেটআপ ফি: ৳৫,০০০',
          description:
            'ফেসবুক পেজ ও অনলাইন শপের জন্য ২৪/৭ বাংলা ও Banglish এআই সেলস এজেন্ট এবং স্বয়ংক্রিয় অর্ডার ম্যানেজমেন্ট।',
          deliverables: [
            'ফেসবুক ও হোয়াটসঅ্যাপে ২৪/৭ বাংলা/Banglish AI রিপ্লাই',
            'স্বয়ংক্রিয় অর্ডার কনফার্মেশন ও গুগল শিট লগিং',
            'অটো ইনভয়েস তৈরি ও কুরিয়ার ট্র্যাকিং মেসেজ',
            'স্থানীয় কুরিয়ার ও ইনভেন্টরি ইন্টিগ্রেশন',
            'মাসিক সার্ভার মনিটরিং ও টেকনিক্যাল সাপোর্ট',
          ],
          highlighted: false,
          mappedService: 'AI Workflow Automation',
        },
        {
          id: 'healthcare-suite-bd',
          targetAudience: 'হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক',
          name: 'Healthcare Web Suite',
          mainPrice: '৳৯,৫০০',
          billingCycle: '/ মাস*',
          setupLabel: 'এককালীন সেটআপ ফি: ৳৩৫,০০০',
          description:
            'প্রাইভেট ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য পূর্ণাঙ্গ ক্লাউড ম্যানেজমেন্ট ওয়েব অ্যাপ ও অটো ল্যাব রিপোর্ট সিস্টেম।',
          deliverables: [
            'অনলাইন সিরিয়াল বুকিং ও রোগীর ডিজিটাল প্রোফাইল',
            'ডাক্তারদের জন্য দ্রুত ডিজিটাল প্রেসক্রিপশন জেনারেটর',
            'হোয়াটসঅ্যাপ ও ইমেইলে অটোমেটিক PDF ল্যাব রিপোর্ট ডেলিভারি',
            'দৈনিক টেস্ট আয়, ডাক্তার কমিশন ও ফার্মেসি স্টক হিসাব',
            'RBAC অ্যাক্সেস কন্ট্রোল ও দৈনিক এনক্রিপ্টেড ক্লাউড ব্যাকআপ',
          ],
          highlighted: true,
          badge: 'ক্লিনিক ও ডায়াগনস্টিকের জন্য সেরা',
          mappedService: 'General Discovery Inquiry',
        },
        {
          id: 'growth-automation-bd',
          targetAudience: 'SME, কোচিং ও সার্ভিস ব্যবসা',
          name: 'Growth Automation',
          mainPrice: '৳৪,৫০০',
          billingCycle: '/ মাস',
          setupLabel: 'এককালীন সেটআপ ফি: ৳১৫,০০০',
          description:
            'মাঝারি ব্যবসা, কোচিং সেন্টার ও এজেন্সির জন্য মাল্টি-চ্যানেল AI অটোমেশন, CRM এবং রিয়েল-টাইম KPI ড্যাশবোর্ড।',
          deliverables: [
            'ফেসবুক, ওয়েবসাইট ও হোয়াটসঅ্যাপ মাল্টি-চ্যানেল AI এজেন্ট',
            'কাস্টমার লিড ম্যানেজমেন্ট ও অটো ফলো-আপ সিস্টেম',
            'দৈনিক বিক্রয়, নগদ প্রবাহ ও লাভ-ক্ষতির রিয়েল-টাইম KPI ড্যাশবোর্ড',
            'অটোমেটেড সাপ্তাহিক ও মাসিক বিজনেস রিপোর্ট',
            'ডেডিকেটেড সাপোর্ট ও ডেটা ব্যাকআপ সুরক্ষা',
          ],
          highlighted: false,
          mappedService: 'Reporting and Business Intelligence',
        },
      ],
    },
    en: {
      eyebrow: 'Transparent Bangladesh Packages',
      headline: 'Local BDT Plans for Clinics, F-Commerce & SMEs.',
      subheadline:
        'Affordable cloud software and 24/7 Bangla/Banglish AI automation built for Bangladesh businesses and healthcare facilities.',
      ctaLabel: 'Select This Package',
      disclaimer:
        '*Healthcare Web Suite monthly fee of Tk 9,500 includes Tk 8,000 core cloud suite subscription + Tk 1,500 WhatsApp/SMS automated lab report bundle. Custom hospital ERPs are scoped based on bed and lab capacity.',
      tiers: [
        {
          id: 'starter-ai-bd',
          targetAudience: 'F-Commerce & Retail Shops',
          name: 'Starter AI',
          mainPrice: 'Tk 2,000',
          billingCycle: '/ month',
          setupLabel: 'One-Time Setup Fee: Tk 5,000',
          description:
            '24/7 Bangla, English & Banglish AI sales agent for Facebook pages and online shops with automated order capture.',
          deliverables: [
            '24/7 Bangla/Banglish AI replies on Facebook & WhatsApp',
            'Automated order confirmation & Google Sheets logging',
            'Auto invoice generation & courier tracking alerts',
            'Local courier & basic inventory synchronization',
            'Monthly uptime monitoring & technical support',
          ],
          highlighted: false,
          mappedService: 'AI Workflow Automation',
        },
        {
          id: 'healthcare-suite-bd',
          targetAudience: 'Clinics & Diagnostic Centers',
          name: 'Healthcare Web Suite',
          mainPrice: 'Tk 9,500',
          billingCycle: '/ month*',
          setupLabel: 'One-Time Setup Fee: Tk 35,000',
          description:
            'Complete cloud clinic & diagnostic center web application with automated WhatsApp PDF lab report delivery.',
          deliverables: [
            'Online serial booking & digital patient medical history',
            'Fast digital prescription generator for doctors',
            'Instant pathology lab report PDFs via WhatsApp & Email',
            'Real-time billing, doctor commissions & pharmacy stock',
            'RBAC access control & daily AES-256 encrypted backups',
          ],
          highlighted: true,
          badge: 'Most Popular for Clinics',
          mappedService: 'General Discovery Inquiry',
        },
        {
          id: 'growth-automation-bd',
          targetAudience: 'SMEs, Coaching & Agencies',
          name: 'Growth Automation',
          mainPrice: 'Tk 4,500',
          billingCycle: '/ month',
          setupLabel: 'One-Time Setup Fee: Tk 15,000',
          description:
            'Full-funnel workflow automation, CRM lead tracking, and real-time sales & profit KPI dashboards for growing SMEs.',
          deliverables: [
            'Omnichannel AI support across Web, Facebook & WhatsApp',
            'Automated lead capture & follow-up reminders',
            'Real-time sales, cash flow & P&L KPI dashboard',
            'Automated weekly & monthly executive summaries',
            'Priority support & encrypted cloud backup',
          ],
          highlighted: false,
          mappedService: 'Reporting and Business Intelligence',
        },
      ],
    },
  },
  intl: {
    en: {
      eyebrow: 'Global B2B Engagement Models',
      headline: 'Clear Fixed-Scope Projects & Monthly Retainers.',
      subheadline:
        'Full-stack AI workflow automation, CRM pipelines, and real-time financial KPI dashboards built around your existing stack.',
      ctaLabel: 'Start With This Plan',
      disclaimer:
        'Custom B2B projects follow a 50% kickoff milestone and 50% final delivery structure (Upwork Escrow or direct bank/SWIFT wire supported). Multi-portal enterprise SaaS builds are scoped after discovery.',
      tiers: [
        {
          id: 'foreign-custom-project',
          targetAudience: 'One-Time System Build',
          name: 'Custom B2B Automation Project',
          mainPrice: '$1,125',
          billingCycle: 'one-time',
          setupLabel: '50% Kickoff · 50% On Delivery',
          description:
            'End-to-end engineering of custom AI workflows, automated data pipelines, or real-time financial KPI dashboards.',
          deliverables: [
            'Workflow architecture audit & technical blueprint',
            'Custom Next.js / Python web portal or automation pipeline',
            'Direct integration with Excel, Sheets, POS, CRM & APIs',
            'RBAC security, edge-case testing & full documentation',
            'Team handover walkthrough & post-launch stabilization',
          ],
          highlighted: false,
          mappedService: 'AI Workflow Automation',
        },
        {
          id: 'foreign-monthly-retainer',
          targetAudience: 'Ongoing Ops & BI Partner',
          name: 'Managed B2B Retainer',
          mainPrice: '$333',
          billingCycle: '/ month',
          setupLabel: 'No Setup Fee · Cancel Anytime',
          description:
            'Dedicated monthly engineering and operational support for continuous KPI reporting, CRM hygiene, and AI workflow upkeep.',
          deliverables: [
            'Active monitoring of live automation & data pipelines',
            'Recurring weekly & monthly executive KPI reporting',
            'CRM pipeline maintenance & B2B lead operations',
            'Human-in-the-loop QA & exception handling',
            'Iterative workflow enhancements & priority support',
          ],
          highlighted: true,
          badge: 'Recommended Retainer',
          mappedService: 'Managed Virtual Assistance',
        },
      ],
    },
    bn: {
      eyebrow: 'আন্তর্জাতিক B2B প্যাকেজসমূহ',
      headline: 'আন্তর্জাতিক ক্লায়েন্টদের জন্য প্রজেক্ট ও রিটেনার মডেল',
      subheadline:
        'আমেরিকা ও ইউরোপের B2B প্রতিষ্ঠানের জন্য কাস্টম AI অটোমেশন, CRM পাইপলাইন এবং রিয়েল-টাইম ফিন্যান্সিয়াল KPI ড্যাশবোর্ড।',
      ctaLabel: 'এই প্ল্যানটি নির্বাচন করুন',
      disclaimer:
        'আন্তর্জাতিক কাস্টম প্রজেক্টে ৫০% অগ্রিম এবং ডেলিভারির পর ৫০% পেমেন্ট প্রযোজ্য (Upwork Escrow বা অনুমোদিত ব্যাংকিং/SWIFT চ্যানেল সমর্থিত)।',
      tiers: [
        {
          id: 'foreign-custom-project',
          targetAudience: 'এককালীন কাস্টম সিস্টেম',
          name: 'Custom B2B Automation Project',
          mainPrice: '$1,125',
          billingCycle: 'এককালীন',
          setupLabel: '৫০% শুরুতে · ৫০% ডেলিভারির পর',
          description:
            'আপনার বিদ্যমান CRM, স্প্রেডশিট ও ওয়েব টুলসের সাথে যুক্ত করে কাস্টম AI ওয়ার্কফ্লো এবং রিয়েল-টাইম KPI ড্যাশবোর্ড নির্মাণ।',
          deliverables: [
            'সম্পূর্ণ ওয়ার্কফ্লো অডিট ও সিস্টেম আর্কিটেকচার ডিজাইন',
            'কাস্টম Next.js / Python ওয়েব পোর্টাল ও ডাটা পাইপলাইন',
            'Excel, Google Sheets, POS ও CRM ইন্টিগ্রেশন',
            'RBAC সিকিউরিটি, টেস্টিং এবং পূর্ণাঙ্গ ডকুমেন্টেশন',
            'টিম হ্যান্ডওভার ও লাইভ লঞ্চ সাপোর্ট',
          ],
          highlighted: false,
          mappedService: 'AI Workflow Automation',
        },
        {
          id: 'foreign-monthly-retainer',
          targetAudience: 'মাসিক অপারেশনস পার্টনার',
          name: 'Managed B2B Retainer',
          mainPrice: '$333',
          billingCycle: '/ মাস',
          setupLabel: 'কোনো সেটআপ ফি নেই',
          description:
            'চলমান AI ওয়ার্কফ্লো মনিটরিং, নিয়মিত এক্সিকিউটিভ KPI রিপোর্টিং এবং CRM অপারেশনস পরিচালনার জন্য মাসিক রিটেনার।',
          deliverables: [
            'সক্রিয় ওয়ার্কফ্লো ও ডাটা পাইপলাইন মনিটরিং',
            'সাপ্তাহিক ও মাসিক ফিন্যান্সিয়াল KPI রিপোর্টিং',
            'CRM ডাটা ম্যানেজমেন্ট ও B2B লিড অপারেশনস',
            'হিউম্যান-ইন-দ্য-লুপ QA ও এক্সেপশন হ্যান্ডলিং',
            'নিরবচ্ছিন্ন আপডেট ও প্রায়োরিটি সাপোর্ট',
          ],
          highlighted: true,
          badge: 'জনপ্রিয় রিটেনার প্ল্যান',
          mappedService: 'Managed Virtual Assistance',
        },
      ],
    },
  },
};

interface PricingSectionProps {
  onSelectTier: (tierSelection: ContactFormValues['service']) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  const { lang } = useLanguage();
  const [marketSelection, setMarketSelection] = useState<{
    lang: Lang;
    market: MarketRegion;
  }>(() => ({ lang, market: lang === 'bn' ? 'bd' : 'intl' }));
  const market =
    marketSelection.lang === lang
      ? marketSelection.market
      : lang === 'bn'
        ? 'bd'
        : 'intl';

  const currentPricing = pricingData[market][lang];
  const isIntlGrid = market === 'intl';

  const selectMarket = (nextMarket: MarketRegion) => {
    setMarketSelection({ lang, market: nextMarket });
  };

  const handleSelect = (tier: PricingTierItem) => {
    onSelectTier(tier.mappedService);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-20 relative overflow-hidden bg-[#EAF2F4] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#536A8A]/25 bg-[#536A8A]/8 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#445A78] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{currentPricing.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1F2A44] sm:text-5xl">
            {currentPricing.headline}
          </h2>
          <p className="mt-4 text-base text-[#1F2A44]/75">
            {currentPricing.subheadline}
          </p>

          {/* Interactive Market Switcher: Bangladesh (BDT) vs International (USD) */}
          <div
            role="group"
            aria-label="Select pricing market currency"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-[#172B40]/90 p-1.5 backdrop-blur-xl"
          >
            <button
              type="button"
              aria-pressed={market === 'bd'}
              onClick={() => selectMarket('bd')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                market === 'bd'
                  ? 'animated-gradient-btn text-white shadow-[0_0_22px_rgba(40,126,131,0.45)]'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <MapPin className="h-4 w-4 text-[#287E83]" aria-hidden="true" />
              <span>
                {lang === 'bn' ? 'বাংলাদেশ (BDT ৳)' : 'Bangladesh (BDT ৳)'}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={market === 'intl'}
              onClick={() => selectMarket('intl')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                market === 'intl'
                  ? 'animated-gradient-btn text-white shadow-[0_0_22px_rgba(83,106,138,0.45)]'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe2 className="h-4 w-4 text-[#B8C6D6]" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'আন্তর্জাতিক (USD $)'
                  : 'International (USD $)'}
              </span>
            </button>
          </div>
        </RevealOnScroll>

        {/* Pricing Cards Grid */}
        <div
          className={`mt-14 grid grid-cols-1 gap-7 lg:items-stretch ${
            isIntlGrid ? 'mx-auto max-w-4xl md:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {currentPricing.tiers.map((tier, idx) => (
            <RevealOnScroll key={tier.id} delayMs={idx * 120}>
              <div
                className={`card-hover-dark relative flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8 ${
                  tier.highlighted
                    ? 'border-2 border-[#287E83] bg-[#223A52]/90 shadow-[0_0_50px_rgba(40,126,131,0.22)]'
                    : 'luminous-border-card'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-[#287E83] uppercase">
                      {tier.targetAudience}
                    </span>
                    {tier.badge && (
                      <span className="rounded-full bg-linear-to-r from-[#536A8A] to-[#287E83] px-3 py-1 text-[11px] font-bold text-white shadow-md">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {tier.name}
                  </h3>

                  {/* Monthly / Project Price + Setup Fee Pill */}
                  <div className="mt-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-white sm:text-4xl">
                        {tier.mainPrice}
                      </span>
                      <span className="text-sm font-medium text-slate-300">
                        {tier.billingCycle}
                      </span>
                    </div>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#B8C6D6]">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#287E83]"
                        aria-hidden="true"
                      />
                      <span>{tier.setupLabel}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#287E83]"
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
                    onClick={() => handleSelect(tier)}
                    className={`w-full rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83] ${
                      tier.highlighted
                        ? 'animated-gradient-btn text-white shadow-[0_0_25px_rgba(83,106,138,0.45)] hover:shadow-[0_0_35px_rgba(40,126,131,0.65)]'
                        : 'border border-white/15 bg-white/6 text-white hover:border-[#287E83]/50 hover:bg-white/12'
                    }`}
                  >
                    {currentPricing.ctaLabel}
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-slate-400">
          {currentPricing.disclaimer}
        </p>
      </div>
    </section>
  );
}