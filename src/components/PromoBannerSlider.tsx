'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

type PosterSceneType = 'healthcare' | 'ecommerce-ai' | 'executive-kpi';

interface PromoPosterSlide {
  id: string;
  scene: PosterSceneType;
  badge: string;
  headline: string;
  highlightText: string;
  description: string;
  bullets: string[];
  priceTag: string;
  setupTag: string;
  ctaText: string;
  secondaryCtaText: string;
  targetHref: string;
  mappedService: string;
  accentGradient: string;
  glowColor: string;
  imageSrc?: string; // ভবিষ্যতে public/banners/ এ আসল ছবি দিলে এখানে পাথ দিতে পারবে
}

const posterSlidesData: Record<Lang, PromoPosterSlide[]> = {
  bn: [
    {
      id: 'poster-healthcare',
      scene: 'healthcare',
      badge: 'হেলথকেয়ার ওয়েব স্যুট',
      headline: 'হাসপাতাল ও ক্লিনিকের জন্য',
      highlightText: 'অটো WhatsApp PDF ল্যাব রিপোর্ট',
      description:
        'কাগজপত্রের ঝামেলা বাদ দিয়ে রোগীর অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন এবং টেস্ট রিপোর্ট তৈরি হওয়া মাত্রই হোয়াটসঅ্যাপে PDF পাঠান।',
      bullets: [
        'অনলাইন সিরিয়াল বুকিং ও ডিজিটাল প্রেসক্রিপশন',
        'হোয়াটসঅ্যাপ ও ইমেইলে অটোমেটিক PDF রিপোর্ট ডেলিভারি',
        'ডাক্তার কমিশন, বিলিং ও ফার্মেসি স্টকের নির্ভুল হিসাব',
      ],
      priceTag: '৳৯,৫০০ / মাস',
      setupTag: 'এককালীন সেটআপ: ৳৩৫,০০০',
      ctaText: 'ক্লিনিক ডেমো দেখুন',
      secondaryCtaText: 'প্যাকেজ বিস্তারিত',
      targetHref: '#contact',
      mappedService: 'General Discovery Inquiry',
      accentGradient: 'from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]',
      glowColor: 'rgba(34, 211, 238, 0.25)',
    },
    {
      id: 'poster-bangla-ai',
      scene: 'ecommerce-ai',
      badge: '২৪/৭ বাংলা ও Banglish AI এজেন্ট',
      headline: 'ফেসবুক ও হোয়াটসঅ্যাপে',
      highlightText: 'স্বয়ংক্রিয় সেলস ও অর্ডার বুকিং',
      description:
        'রাত-দিন ২৪ ঘণ্টা ক্রেতার বাংলা ও Banglish প্রশ্নের উত্তর দিন, অটোমেটিক ইনভয়েস তৈরি করুন এবং কুরিয়ার বুকিং সম্পন্ন করুন।',
      bullets: [
        'বাংলা, ইংরেজি ও Banglish ভাষায় তাৎক্ষণিক রিপ্লাই',
        'অটো অর্ডার কনফার্মেশন ও গুগল শিট/ইনভেন্টরি সিঙ্ক',
        'অটো ইনভয়েস ও কুরিয়ার ট্র্যাকিং মেসেজ ডেলিভারি',
      ],
      priceTag: '৳২,০০০ / মাস',
      setupTag: 'এককালীন সেটআপ: ৳৫,০০০',
      ctaText: 'AI এজেন্ট চালু করুন',
      secondaryCtaText: 'সকল প্যাকেজ',
      targetHref: '#contact',
      mappedService: 'AI Workflow Automation',
      accentGradient: 'from-[#8B5CF6] via-[#EC4899] to-[#22D3EE]',
      glowColor: 'rgba(139, 92, 246, 0.28)',
    },
    {
      id: 'poster-kpi-bi',
      scene: 'executive-kpi',
      badge: 'এন্টারপ্রাইজ KPI ও অটোমেশন',
      headline: 'Excel, POS ও CRM থেকে',
      highlightText: 'রিয়েল-টাইম বিক্রয় ও লাভ-ক্ষতির ড্যাশবোর্ড',
      description:
        'ম্যানুয়াল হিসাব মেলানোর সময় বাঁচিয়ে আপনার ব্যবসার দৈনিক বিক্রি, ক্যাশ-ফ্লো এবং নিট মুনাফার লাইভ চিত্র দেখুন এক স্ক্রিনে।',
      bullets: [
        'Excel, Google Sheets, POS ও CRM অটো সিঙ্ক',
        'দৈনিক, সাপ্তাহিক ও মাসিক এক্সিকিউটিভ KPI রিপোর্ট',
        'RBAC সিকিউরিটি ও দৈনিক এনক্রিপ্টেড ব্যাকআপ',
      ],
      priceTag: '৳৪,৫০০ / মাস',
      setupTag: 'এককালীন সেটআপ: ৳১৫,০০০',
      ctaText: 'ড্যাশবোর্ড সলিউশন নিন',
      secondaryCtaText: 'প্রাইসিং দেখুন',
      targetHref: '#pricing',
      mappedService: 'KPI Dashboards & Reporting',
      accentGradient: 'from-[#3B82F6] via-[#22D3EE] to-[#10B981]',
      glowColor: 'rgba(59, 130, 246, 0.26)',
    },
  ],
  en: [
    {
      id: 'poster-healthcare',
      scene: 'healthcare',
      badge: 'Healthcare Web Suite',
      headline: 'Modern Clinic Software With',
      highlightText: 'Auto WhatsApp PDF Lab Reports',
      description:
        'Replace paper registers with online patient serials, fast digital prescriptions, and instant WhatsApp & Email pathology PDF delivery.',
      bullets: [
        'Online patient serials & digital prescription builder',
        'Instant pathology PDF reports sent to patient WhatsApp',
        'Real-time billing, doctor commissions & pharmacy stock',
      ],
      priceTag: 'Tk 9,500 / mo',
      setupTag: 'One-Time Setup: Tk 35,000',
      ctaText: 'Request Clinic Demo',
      secondaryCtaText: 'View Pricing',
      targetHref: '#contact',
      mappedService: 'General Discovery Inquiry',
      accentGradient: 'from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]',
      glowColor: 'rgba(34, 211, 238, 0.25)',
    },
    {
      id: 'poster-kpi-bi',
      scene: 'executive-kpi',
      badge: 'Global B2B Automation & BI',
      headline: 'Turn Spreadsheets & CRMs Into',
      highlightText: 'Real-Time Executive KPI Dashboards',
      description:
        'Eliminate manual copy-pasting with automated data pipelines, AI lead scoring, and live revenue, cash flow, and P&L visibility.',
      bullets: [
        'Automated sync across Excel, Sheets, POS & CRMs',
        'Daily, weekly & monthly executive P&L telemetry',
        'RBAC security, AES-256 encryption & human QA',
      ],
      priceTag: '$333 / month',
      setupTag: 'Custom B2B Project: $1,125',
      ctaText: 'Scope Your Project',
      secondaryCtaText: 'Compare Plans',
      targetHref: '#pricing',
      mappedService: 'KPI Dashboards & Reporting',
      accentGradient: 'from-[#3B82F6] via-[#22D3EE] to-[#10B981]',
      glowColor: 'rgba(59, 130, 246, 0.26)',
    },
    {
      id: 'poster-bangla-ai',
      scene: 'ecommerce-ai',
      badge: '24/7 Multilingual AI Agents',
      headline: 'Automate Customer Support With',
      highlightText: 'Bangla, English & Banglish AI',
      description:
        'Capture leads and confirm orders 24/7 across Web, Facebook, and WhatsApp with automated invoicing and courier dispatch.',
      bullets: [
        '24/7 instant replies in Bangla, English & Banglish',
        'Automated order capture, invoice PDF & stock sync',
        'Integrated local courier booking & tracking alerts',
      ],
      priceTag: 'Tk 2,000 / mo',
      setupTag: 'One-Time Setup: Tk 5,000',
      ctaText: 'Launch AI Agent',
      secondaryCtaText: 'Explore Services',
      targetHref: '#contact',
      mappedService: 'AI Workflow Automation',
      accentGradient: 'from-[#8B5CF6] via-[#EC4899] to-[#22D3EE]',
      glowColor: 'rgba(139, 92, 246, 0.28)',
    },
  ],
};

function PosterVisualStage({
  scene,
  lang,
}: {
  scene: PosterSceneType;
  lang: Lang;
}) {
  if (scene === 'healthcare') {
    return (
      <div className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[360px]">
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-linear-to-tr from-[#22D3EE]/25 via-[#3B82F6]/20 to-[#8B5CF6]/25 blur-3xl"
        />

        {/* Illustrated Doctor Character + Clinical Tablet */}
        <svg
          viewBox="0 0 360 320"
          className="relative z-10 h-full w-full drop-shadow-[0_18px_35px_rgba(8,11,26,0.85)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="docCoatGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="docBgCircle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Backdrop Arch */}
          <circle cx="180" cy="168" r="126" fill="url(#docBgCircle)" />
          <circle
            cx="180"
            cy="168"
            r="126"
            stroke="#22D3EE"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Doctor Shoulders & Lab Coat */}
          <path
            d="M92 296C92 238 128 208 180 208C232 208 268 238 268 296H92Z"
            fill="url(#docCoatGrad)"
          />
          {/* Inner Scrub Shirt */}
          <path d="M154 208L180 256L206 208H154Z" fill="#0EA5E9" />
          {/* Coat Lapels */}
          <path d="M154 208L138 258L168 264L180 256L154 208Z" fill="#E2E8F0" />
          <path d="M206 208L222 258L192 264L180 256L206 208Z" fill="#E2E8F0" />

          {/* Neck & Head */}
          <rect x="166" y="176" width="28" height="36" rx="12" fill="#F1C29B" />
          <circle cx="180" cy="142" r="40" fill="#F6C8A2" />
          {/* Hair */}
          <path
            d="M140 138C140 110 158 94 182 94C206 94 222 110 220 136C214 120 198 114 180 114C162 114 146 122 140 138Z"
            fill="#1E293B"
          />
          {/* Glasses & Friendly Expression */}
          <rect
            x="156"
            y="134"
            width="18"
            height="12"
            rx="4"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          <rect
            x="186"
            y="134"
            width="18"
            height="12"
            rx="4"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          <line x1="174" y1="140" x2="186" y2="140" stroke="#0F172A" strokeWidth="2.2" />
          <path
            d="M171 158C175 163 185 163 189 158"
            stroke="#7C2D12"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Stethoscope */}
          <path
            d="M148 212C144 242 152 268 180 268C208 268 216 242 212 212"
            stroke="#1E293B"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="212" cy="248" r="9" fill="#22D3EE" stroke="#0F172A" strokeWidth="2.5" />

          {/* Digital Tablet in Hand */}
          <rect
            x="126"
            y="246"
            width="108"
            height="54"
            rx="10"
            fill="#0F172A"
            stroke="#22D3EE"
            strokeWidth="2"
          />
          <rect x="136" y="256" width="46" height="6" rx="3" fill="#22D3EE" />
          <rect x="136" y="268" width="84" height="5" rx="2.5" fill="#475569" />
          <rect x="136" y="279" width="66" height="5" rx="2.5" fill="#475569" />
        </svg>

        {/* Floating Poster Card 1: WhatsApp PDF Report */}
        <div className="animate-float-slow absolute top-4 right-0 z-20 max-w-[215px] rounded-2xl border border-emerald-400/40 bg-[#080B1A]/95 p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-emerald-300">
                {lang === 'bn' ? 'WhatsApp PDF পাঠানো হয়েছে' : 'WhatsApp PDF Sent'}
              </p>
              <p className="text-[10px] text-slate-400">Lab_Report_#1042.pdf</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1 text-[10px] text-slate-200">
            <span>{lang === 'bn' ? 'ডাক্তার ভেরিফায়েড' : 'Doctor Verified'}</span>
            <span className="font-bold text-[#22D3EE]">✓✓</span>
          </div>
        </div>

        {/* Floating Poster Card 2: Online Serial & Rx */}
        <div className="animate-float-delayed absolute bottom-5 left-0 z-20 rounded-2xl border border-[#22D3EE]/40 bg-[#131136]/95 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <p className="text-[10px] font-bold tracking-wider text-[#22D3EE] uppercase">
            {lang === 'bn' ? 'লাইভ সিরিয়াল ও প্রেসক্রিপশন' : 'Live Serial & Rx'}
          </p>
          <p className="mt-0.5 text-xs font-extrabold text-white">
            {lang === 'bn' ? 'রোগী #১৮ · ডিজিটাল Rx প্রস্তুত' : 'Patient #18 · Digital Rx Ready'}
          </p>
        </div>
      </div>
    );
  }

  if (scene === 'ecommerce-ai') {
    return (
      <div className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[360px]">
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-linear-to-tr from-[#8B5CF6]/30 via-[#EC4899]/20 to-[#22D3EE]/25 blur-3xl"
        />

        {/* Illustrated Entrepreneur with Smartphone & Delivery Box */}
        <svg
          viewBox="0 0 360 320"
          className="relative z-10 h-full w-full drop-shadow-[0_18px_35px_rgba(8,11,26,0.85)]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="180" cy="168" r="126" fill="#8B5CF6" fillOpacity="0.16" />
          <circle
            cx="180"
            cy="168"
            r="126"
            stroke="#EC4899"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Torso / Modern Blazer */}
          <path
            d="M98 296C98 240 132 210 180 210C228 210 262 240 262 296H98Z"
            fill="#1E1B4B"
          />
          <path d="M160 210L180 258L200 210H160Z" fill="#F8FAFC" />

          {/* Neck & Head */}
          <rect x="166" y="176" width="28" height="36" rx="12" fill="#E9B48B" />
          <circle cx="180" cy="142" r="39" fill="#F0BE96" />
          <path
            d="M141 136C141 108 160 92 182 92C206 92 221 108 219 135C212 118 196 112 180 112C163 112 147 120 141 136Z"
            fill="#0F172A"
          />
          {/* Smile & Eyes */}
          <circle cx="166" cy="140" r="3" fill="#0F172A" />
          <circle cx="194" cy="140" r="3" fill="#0F172A" />
          <path
            d="M170 156C174 162 186 162 190 156"
            stroke="#7C2D12"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Parcel Box & Smartphone */}
          <rect
            x="114"
            y="242"
            width="64"
            height="52"
            rx="8"
            fill="#F59E0B"
            stroke="#FDE68A"
            strokeWidth="1.5"
          />
          <line x1="146" y1="242" x2="146" y2="294" stroke="#FEF3C7" strokeWidth="4" />
          <rect
            x="194"
            y="234"
            width="46"
            height="64"
            rx="9"
            fill="#0F172A"
            stroke="#22D3EE"
            strokeWidth="2"
          />
          <circle cx="217" cy="256" r="9" fill="#22D3EE" fillOpacity="0.25" />
          <path
            d="M213 256L216 259L222 253"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Floating Chat Bubble: Bangla / Banglish AI */}
        <div className="animate-float-slow absolute top-3 right-0 z-20 max-w-[235px] rounded-2xl border border-[#8B5CF6]/45 bg-[#080B1A]/95 p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#C4B5FD] uppercase">
            <MessageSquare className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>{lang === 'bn' ? '২৪/৭ বাংলা AI রিপ্লাই' : '24/7 Banglish AI Reply'}</span>
          </div>
          <p className="mt-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
            “ভাইয়া প্রাইস কত এবং ডেলিভারি চার্জ?”
          </p>
          <p className="mt-1.5 rounded-lg bg-[#8B5CF6]/20 px-2.5 py-1.5 text-[11px] font-medium text-white">
            “জি ভাইয়া, ১,২৫০৳! অর্ডার কনফার্ম করতে নাম ও ঠিকানা দিন ✅”
          </p>
        </div>

        {/* Floating Courier Sync Badge */}
        <div className="animate-float-delayed absolute bottom-5 left-0 z-20 rounded-2xl border border-emerald-400/40 bg-[#131136]/95 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <p className="text-[10px] font-bold text-emerald-300 uppercase">
            {lang === 'bn' ? 'অটো ইনভয়েস ও কুরিয়ার' : 'Auto Invoice & Courier'}
          </p>
          <p className="mt-0.5 text-xs font-extrabold text-white">
            {lang === 'bn' ? 'পার্সেল বুকড · ট্র্যাকিং Sent' : 'Parcel Booked · SMS Sent'}
          </p>
        </div>
      </div>
    );
  }

  // Executive KPI Scene
  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[360px]">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-linear-to-tr from-[#3B82F6]/30 via-[#22D3EE]/20 to-[#10B981]/25 blur-3xl"
      />

      {/* Illustrated Executive Reviewing Analytics */}
      <svg
        viewBox="0 0 360 320"
        className="relative z-10 h-full w-full drop-shadow-[0_18px_35px_rgba(8,11,26,0.85)]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="180" cy="168" r="126" fill="#3B82F6" fillOpacity="0.16" />
        <circle
          cx="180"
          cy="168"
          r="126"
          stroke="#22D3EE"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Suit & Tie */}
        <path
          d="M94 296C94 238 130 208 180 208C230 208 266 238 266 296H94Z"
          fill="#0F172A"
        />
        <path d="M158 208L180 264L202 208H158Z" fill="#F8FAFC" />
        <path d="M176 218L180 262L184 218L180 212L176 218Z" fill="#22D3EE" />

        {/* Neck & Head */}
        <rect x="166" y="176" width="28" height="36" rx="12" fill="#EDC09A" />
        <circle cx="180" cy="142" r="39" fill="#F3C7A2" />
        <path
          d="M141 136C141 108 160 92 182 92C206 92 221 108 219 135C212 118 196 112 180 112C163 112 147 120 141 136Z"
          fill="#1E293B"
        />
        <circle cx="166" cy="140" r="3" fill="#0F172A" />
        <circle cx="194" cy="140" r="3" fill="#0F172A" />
        <path
          d="M171 157C175 162 185 162 189 157"
          stroke="#7C2D12"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Laptop / Executive Terminal */}
        <rect
          x="118"
          y="244"
          width="124"
          height="52"
          rx="9"
          fill="#1E293B"
          stroke="#60A5FA"
          strokeWidth="2"
        />
        <rect x="132" y="274" width="14" height="14" rx="2" fill="#3B82F6" />
        <rect x="152" y="266" width="14" height="22" rx="2" fill="#8B5CF6" />
        <rect x="172" y="258" width="14" height="30" rx="2" fill="#22D3EE" />
        <rect x="192" y="252" width="14" height="36" rx="2" fill="#10B981" />
      </svg>

      {/* Floating Revenue KPI Card */}
      <div className="animate-float-slow absolute top-4 right-0 z-20 rounded-2xl border border-[#22D3EE]/45 bg-[#080B1A]/95 p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#22D3EE]/20 text-[#22D3EE]">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">
              {lang === 'bn' ? 'লাইভ P&L ও ক্যাশ-ফ্লো' : 'Live P&L & Cash Flow'}
            </p>
            <p className="text-sm font-extrabold text-white">
              {lang === 'bn' ? 'রিয়েল-টাইম KPI সিঙ্ক' : '100% Auto-Synced'}
            </p>
          </div>
        </div>
      </div>

      {/* Floating Security Badge */}
      <div className="animate-float-delayed absolute bottom-5 left-0 z-20 flex items-center gap-2 rounded-2xl border border-[#8B5CF6]/45 bg-[#131136]/95 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <ShieldCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        <span className="text-xs font-bold text-white">RBAC · AES-256</span>
      </div>
    </div>
  );
}

interface PromoBannerSliderProps {
  onSelectService?: (serviceName: string) => void;
}

export function PromoBannerSlider({ onSelectService }: PromoBannerSliderProps) {
  const { lang } = useLanguage();
  const slides = posterSlidesData[lang];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const activeSlide = slides[currentIndex] || slides[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleAction = (slide: PromoPosterSlide, href: string) => {
    onSelectService?.(slide.mappedService);
    const targetEl = document.querySelector(href);
    targetEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label={
        lang === 'bn'
          ? 'প্রধান সফটওয়্যার ও অটোমেশন পোস্টার'
          : 'Featured Solutions Poster Showcase'
      }
      className="relative z-20 bg-linear-to-b from-[#0D102B] to-[#0D102B] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ boxShadow: `0 24px 70px ${activeSlide.glowColor}` }}
          className="luminous-border-card relative overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br from-[#111538]/95 via-[#0B0F26]/95 to-[#16123B]/95 p-6 transition-shadow duration-500 sm:p-10 lg:p-12"
        >
          {/* Decorative Grid & Top Accent Line */}
          <div
            aria-hidden="true"
            className="tech-grid-overlay pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${activeSlide.accentGradient}`}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 6 Columns: Poster Headline, Price Pill, Bullets & CTAs */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/12 px-3.5 py-1 text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeSlide.badge}</span>
                </span>

                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                  {lang === 'bn'
                    ? `পোস্টার ০${currentIndex + 1} / ০${slides.length}`
                    : `Poster 0${currentIndex + 1} / 0${slides.length}`}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.15]">
                {activeSlide.headline}{' '}
                <span className="animated-gradient-text block sm:inline">
                  {activeSlide.highlightText}
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeSlide.description}
              </p>

              {/* Highlighted Poster Pricing Strip */}
              <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-[#080B1A]/85 px-4 py-2.5">
                <span className="text-lg font-extrabold text-[#22D3EE] sm:text-xl">
                  {activeSlide.priceTag}
                </span>
                <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#C4B5FD]">
                  {activeSlide.setupTag}
                </span>
              </div>

              {/* Key Features List */}
              <ul className="mt-5 space-y-2">
                {activeSlide.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Poster CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleAction(activeSlide, activeSlide.targetHref)}
                  className="animated-gradient-btn group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(34,211,238,0.65)]"
                >
                  <span>{activeSlide.ctaText}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handleAction(activeSlide, '#pricing')}
                  className="inline-flex items-center rounded-xl border border-white/20 bg-white/6 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#22D3EE]/60 hover:bg-white/12"
                >
                  {activeSlide.secondaryCtaText}
                </button>
              </div>
            </div>

            {/* Right 6 Columns: Large Human + UI Visual Poster Stage */}
            <div className="lg:col-span-6">
              {activeSlide.imageSrc ? (
                <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeSlide.imageSrc}
                    alt={activeSlide.highlightText}
                    className="h-[340px] w-full object-cover sm:h-[380px]"
                  />
                </div>
              ) : (
                <PosterVisualStage scene={activeSlide.scene} lang={lang} />
              )}
            </div>
          </div>

          {/* Bottom Poster Navigation Controls */}
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Poster ${idx + 1}: ${s.badge}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-9 bg-linear-to-r from-[#22D3EE] to-[#8B5CF6]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous poster"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next poster"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}