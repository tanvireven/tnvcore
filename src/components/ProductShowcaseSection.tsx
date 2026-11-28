'use client';

import React, { useState } from 'react';
import {
  Bot,
  Stethoscope,
  BarChart3,
  Sparkles,
  Send,
  CheckCircle2,
  FileCheck2,
  Truck,
  Receipt,
  ShieldCheck,
  RefreshCw,
  UserCheck,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

type ShowcaseTab = 'ai-agent' | 'healthcare' | 'kpi-dashboard';
type KpiPeriod = 'week' | 'month' | 'quarter';

interface AiScenario {
  id: string;
  promptLabel: string;
  customerMsg: string;
  aiReply: string;
  detectedIntent: string;
  languageTag: string;
  invoiceId: string;
  orderAmount: string;
  courierStatus: string;
  sheetStatus: string;
}

interface LabCase {
  id: string;
  patientName: string;
  patientId: string;
  ageGender: string;
  doctorName: string;
  testTitle: string;
  sampleTime: string;
  metrics: {
    parameter: string;
    result: string;
    reference: string;
    status: 'Normal' | 'Borderline';
  }[];
  rxNote: string;
}

const aiScenariosData: Record<Lang, AiScenario[]> = {
  bn: [
    {
      id: 'price-inquiry',
      promptLabel: '১. দাম ও ডেলিভারি প্রশ্ন',
      customerMsg: 'ভাইয়া প্রিমিয়াম কম্বো প্যাকটার প্রাইস কত আর ঢাকায় ডেলিভারি চার্জ কত?',
      aiReply:
        'আসসালামু আলাইকুম ভাইয়া! প্রিমিয়াম কম্বো প্যাকটির দাম ১,৪৫০৳ এবং ঢাকার ভেতরে ডেলিভারি চার্জ মাত্র ৬০৳। অর্ডার কনফার্ম করতে আপনার নাম, ঠিকানা ও মোবাইল নম্বর দিন।',
      detectedIntent: 'Price & Delivery Inquiry',
      languageTag: 'Bangla + Banglish NLP',
      invoiceId: 'Draft #INV-1084',
      orderAmount: '৳১,৫১০ (ডেলিভারিসহ)',
      courierStatus: 'ঠিকানার জন্য অপেক্ষমাণ',
      sheetStatus: 'লিড লগ সম্পন্ন (Google Sheets)',
    },
    {
      id: 'order-confirm',
      promptLabel: '২. অর্ডার কনফার্মেশন (Banglish)',
      customerMsg: 'Order confirm korbo. Name: Tanvir, Address: Mirpur-10, Dhaka, 017XXXXXXXX',
      aiReply:
        'ধন্যবাদ Tanvir ভাইয়া! আপনার অর্ডার (#ORD-842) সফলভাবে কনফার্ম হয়েছে। ইনভয়েস PDF পাঠানো হয়েছে এবং কুরিয়ার বুকিং সম্পন্ন হয়েছে।',
      detectedIntent: 'Instant Order Capture',
      languageTag: 'Banglish Entity Extraction',
      invoiceId: 'Paid/COD #INV-1085',
      orderAmount: '৳১,৫১০ (COD)',
      courierStatus: 'Steadfast বুকড · ট্র্যাকিং Sent',
      sheetStatus: 'ইনভেন্টরি ও সেলস শিট আপডেটেড',
    },
    {
      id: 'tracking-check',
      promptLabel: '৩. পার্সেল ট্র্যাকিং চেক',
      customerMsg: 'Amar parcel ta ekhon kothay ache? Kobe pabo?',
      aiReply:
        'আপনার পার্সেলটি (#TRK-9921) বর্তমানে মিরপুর হাব-এ পৌঁছেছে এবং আজ বিকেল ৫টার মধ্যে ডেলিভারি হবে। রাইডার কল করলে রিসিভ করবেন।',
      detectedIntent: 'Live Courier Status Lookup',
      languageTag: 'Banglish Support Query',
      invoiceId: 'Verified #INV-1085',
      orderAmount: '৳১,৫১০ (In Transit)',
      courierStatus: 'Out for Delivery (Mirpur Hub)',
      sheetStatus: 'সাপোর্ট টিকিট অটো-ক্লোজড',
    },
  ],
  en: [
    {
      id: 'price-inquiry',
      promptLabel: '1. Price & Delivery Query',
      customerMsg: 'Bhaiya premium combo pack er price koto and Dhaka delivery charge?',
      aiReply:
        'Hello! The Premium Combo Pack is Tk 1,450 and inside-Dhaka delivery is Tk 60. Please share your name, address, and phone number to confirm your order.',
      detectedIntent: 'Price & Delivery Inquiry',
      languageTag: 'Bangla + Banglish NLP',
      invoiceId: 'Draft #INV-1084',
      orderAmount: 'Tk 1,510 (incl. delivery)',
      courierStatus: 'Awaiting Delivery Address',
      sheetStatus: 'Lead Logged to Google Sheets',
    },
    {
      id: 'order-confirm',
      promptLabel: '2. Instant Order Confirmation',
      customerMsg: 'Order confirm korbo. Name: Tanvir, Address: Mirpur-10, Dhaka, 017XXXXXXXX',
      aiReply:
        'Thank you Tanvir! Your order (#ORD-842) is confirmed. Your PDF invoice has been generated and courier pickup is scheduled.',
      detectedIntent: 'Instant Order Capture',
      languageTag: 'Banglish Entity Extraction',
      invoiceId: 'COD #INV-1085',
      orderAmount: 'Tk 1,510 (Cash on Delivery)',
      courierStatus: 'Courier Booked · Tracking SMS Sent',
      sheetStatus: 'Inventory & Sales Ledger Synced',
    },
    {
      id: 'tracking-check',
      promptLabel: '3. Parcel Tracking Lookup',
      customerMsg: 'Amar parcel ta ekhon kothay ache? Kobe pabo?',
      aiReply:
        'Your parcel (#TRK-9921) has reached the Mirpur Hub and is out for delivery today before 5:00 PM.',
      detectedIntent: 'Live Courier Status Lookup',
      languageTag: 'Banglish Support Query',
      invoiceId: 'Verified #INV-1085',
      orderAmount: 'Tk 1,510 (In Transit)',
      courierStatus: 'Out for Delivery (Mirpur Hub)',
      sheetStatus: 'Support Query Auto-Resolved',
    },
  ],
};

const labCasesData: Record<Lang, LabCase[]> = {
  bn: [
    {
      id: 'cbc-case',
      patientName: 'মোঃ রহিম উদ্দিন',
      patientId: 'PT-2026-0419',
      ageGender: '৪২ বছর · পুরুষ',
      doctorName: 'ডাঃ ফারহানা আক্তার (MBBS, FCPS)',
      testTitle: 'Complete Blood Count (CBC) & Fasting Glucose',
      sampleTime: 'সকাল ১০:১৫ · সিরিয়াল #১৪',
      metrics: [
        {
          parameter: 'Hemoglobin (Hb)',
          result: '14.2 g/dL',
          reference: '13.0 – 17.0 g/dL',
          status: 'Normal',
        },
        {
          parameter: 'Total WBC Count',
          result: '7,800 /cmm',
          reference: '4,000 – 11,000 /cmm',
          status: 'Normal',
        },
        {
          parameter: 'Fasting Blood Sugar',
          result: '6.4 mmol/L',
          reference: '3.9 – 6.1 mmol/L',
          status: 'Borderline',
        },
      ],
      rxNote: 'ডিজিটাল প্রেসক্রিপশন সংযুক্ত · নিবন্ধিত চিকিৎসক কর্তৃক অনুমোদিত',
    },
    {
      id: 'lipid-case',
      patientName: 'সাবিনা ইয়াসমিন',
      patientId: 'PT-2026-0422',
      ageGender: '৩৫ বছর · মহিলা',
      doctorName: 'ডাঃ মাহমুদুল হাসান (MBBS, MD)',
      testTitle: 'Fasting Lipid Profile & Thyroid (TSH)',
      sampleTime: 'সকাল ১১:৩০ · সিরিয়াল #১৯',
      metrics: [
        {
          parameter: 'Total Cholesterol',
          result: '184 mg/dL',
          reference: '< 200 mg/dL',
          status: 'Normal',
        },
        {
          parameter: 'Triglycerides',
          result: '138 mg/dL',
          reference: '< 150 mg/dL',
          status: 'Normal',
        },
        {
          parameter: 'Serum TSH',
          result: '2.65 µIU/mL',
          reference: '0.4 – 4.2 µIU/mL',
          status: 'Normal',
        },
      ],
      rxNote: 'ডিজিটাল প্রেসক্রিপশন সংযুক্ত · নিবন্ধিত চিকিৎসক কর্তৃক অনুমোদিত',
    },
  ],
  en: [
    {
      id: 'cbc-case',
      patientName: 'Md. Rahim Uddin',
      patientId: 'PT-2026-0419',
      ageGender: '42 Yrs · Male',
      doctorName: 'Dr. Farhana Akter (MBBS, FCPS)',
      testTitle: 'Complete Blood Count (CBC) & Fasting Glucose',
      sampleTime: '10:15 AM · Serial #14',
      metrics: [
        {
          parameter: 'Hemoglobin (Hb)',
          result: '14.2 g/dL',
          reference: '13.0 – 17.0 g/dL',
          status: 'Normal',
        },
        {
          parameter: 'Total WBC Count',
          result: '7,800 /cmm',
          reference: '4,000 – 11,000 /cmm',
          status: 'Normal',
        },
        {
          parameter: 'Fasting Blood Sugar',
          result: '6.4 mmol/L',
          reference: '3.9 – 6.1 mmol/L',
          status: 'Borderline',
        },
      ],
      rxNote: 'Digital Prescription Linked · Verified by Registered Physician',
    },
    {
      id: 'lipid-case',
      patientName: 'Sabina Yasmin',
      patientId: 'PT-2026-0422',
      ageGender: '35 Yrs · Female',
      doctorName: 'Dr. Mahmudul Hasan (MBBS, MD)',
      testTitle: 'Fasting Lipid Profile & Thyroid (TSH)',
      sampleTime: '11:30 AM · Serial #19',
      metrics: [
        {
          parameter: 'Total Cholesterol',
          result: '184 mg/dL',
          reference: '< 200 mg/dL',
          status: 'Normal',
        },
        {
          parameter: 'Triglycerides',
          result: '138 mg/dL',
          reference: '< 150 mg/dL',
          status: 'Normal',
        },
        {
          parameter: 'Serum TSH',
          result: '2.65 µIU/mL',
          reference: '0.4 – 4.2 µIU/mL',
          status: 'Normal',
        },
      ],
      rxNote: 'Digital Prescription Linked · Verified by Registered Physician',
    },
  ],
};

const kpiPeriodData: Record<
  KpiPeriod,
  {
    enLabel: string;
    bnLabel: string;
    revenue: string;
    revenueDelta: string;
    netProfit: string;
    profitMargin: string;
    cashFlow: string;
    reconciledCount: string;
    bars: { label: string; revenuePct: number; expensePct: number; valueLabel: string }[];
  }
> = {
  week: {
    enLabel: '7-Day Sprint',
    bnLabel: 'সাপ্তাহিক রিপোর্ট',
    revenue: '$14,820',
    revenueDelta: '+18.4%',
    netProfit: '$6,490',
    profitMargin: '43.8% Margin',
    cashFlow: '+$5,920',
    reconciledCount: '312 POS & CRM rows synced',
    bars: [
      { label: 'Mon', revenuePct: 58, expensePct: 30, valueLabel: '$1,840' },
      { label: 'Tue', revenuePct: 66, expensePct: 34, valueLabel: '$2,110' },
      { label: 'Wed', revenuePct: 62, expensePct: 31, valueLabel: '$1,980' },
      { label: 'Thu', revenuePct: 78, expensePct: 36, valueLabel: '$2,450' },
      { label: 'Fri', revenuePct: 88, expensePct: 39, valueLabel: '$2,790' },
      { label: 'Sat', revenuePct: 74, expensePct: 33, valueLabel: '$2,320' },
      { label: 'Sun', revenuePct: 45, expensePct: 22, valueLabel: '$1,330' },
    ],
  },
  month: {
    enLabel: 'Monthly P&L',
    bnLabel: 'মাসিক রিপোর্ট',
    revenue: '$62,450',
    revenueDelta: '+24.1%',
    netProfit: '$28,100',
    profitMargin: '45.0% Margin',
    cashFlow: '+$24,800',
    reconciledCount: '1,480 POS & CRM rows synced',
    bars: [
      { label: 'Wk 1', revenuePct: 64, expensePct: 32, valueLabel: '$13,900' },
      { label: 'Wk 2', revenuePct: 73, expensePct: 35, valueLabel: '$15,200' },
      { label: 'Wk 3', revenuePct: 82, expensePct: 37, valueLabel: '$16,150' },
      { label: 'Wk 4', revenuePct: 92, expensePct: 40, valueLabel: '$17,200' },
    ],
  },
  quarter: {
    enLabel: 'Quarterly View',
    bnLabel: 'ত্রৈমাসিক (Q4)',
    revenue: '$184,900',
    revenueDelta: '+31.6%',
    netProfit: '$84,250',
    profitMargin: '45.6% Margin',
    cashFlow: '+$76,400',
    reconciledCount: '4,620 POS & CRM rows synced',
    bars: [
      { label: 'Month 1', revenuePct: 68, expensePct: 34, valueLabel: '$56,400' },
      { label: 'Month 2', revenuePct: 79, expensePct: 36, valueLabel: '$61,800' },
      { label: 'Month 3', revenuePct: 94, expensePct: 39, valueLabel: '$66,700' },
    ],
  },
};

export function ProductShowcaseSection() {
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const [activeTab, setActiveTab] = useState<ShowcaseTab>('ai-agent');

  // Tab 1 State: AI Agent Simulator
  const scenarios = aiScenariosData[lang];
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(1);
  const activeScenario = scenarios[selectedScenarioIdx] || scenarios[0];

  // Tab 2 State: Healthcare PDF Dispatch Simulator
  const labCases = labCasesData[lang];
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [dispatchState, setDispatchState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const activeLabCase = labCases[selectedCaseIdx] || labCases[0];

  // Tab 3 State: KPI Dashboard Period
  const [kpiPeriod, setKpiPeriod] = useState<KpiPeriod>('month');
  const currentKpi = kpiPeriodData[kpiPeriod];
  const platformModules = isBn
    ? [
        {
          Icon: Bot,
          tab: 'ai-agent' as const,
          title: 'AI সেলস ও সাপোর্ট',
          summary: 'বাংলা, ইংরেজি ও Banglish কথোপকথন থেকে অর্ডার ও ফলো-আপ।',
        },
        {
          Icon: Stethoscope,
          tab: 'healthcare' as const,
          title: 'ক্লিনিক ম্যানেজমেন্ট',
          summary: 'অ্যাপয়েন্টমেন্ট, ডিজিটাল প্রেসক্রিপশন ও রিপোর্ট ডেলিভারি।',
        },
        {
          Icon: BarChart3,
          tab: 'kpi-dashboard' as const,
          title: 'KPI ও রিপোর্টিং',
          summary: 'বিক্রি, ব্যয় ও অপারেশনাল পারফরম্যান্সের একীভূত চিত্র।',
        },
      ]
    : [
        {
          Icon: Bot,
          tab: 'ai-agent' as const,
          title: 'AI sales & support',
          summary: 'Connect multilingual conversations to orders and follow-ups.',
        },
        {
          Icon: Stethoscope,
          tab: 'healthcare' as const,
          title: 'Clinic management',
          summary: 'Coordinate appointments, digital prescriptions, and report delivery.',
        },
        {
          Icon: BarChart3,
          tab: 'kpi-dashboard' as const,
          title: 'KPI & reporting',
          summary: 'Bring sales, costs, and operational performance into one view.',
        },
      ];

  const handleDispatchPdf = () => {
    setDispatchState('sending');
    window.setTimeout(() => {
      setDispatchState('sent');
    }, 750);
  };

  const handleSwitchLabCase = (idx: number) => {
    setSelectedCaseIdx(idx);
    setDispatchState('idle');
  };

  return (
    <section
      id="product-showcase"
      className="scroll-mt-20 relative overflow-hidden bg-[#F4F1EA] pb-20 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[500px] bg-[#0E7490] sm:h-[440px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-4xl pt-16 text-center sm:pt-20">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isBn
                ? 'ইন্টারঅ্যাক্টিভ প্রোডাক্ট প্রোটোটাইপ · স্যাম্পল ডেটা'
                : 'Interactive Product Prototype · Sample Data'}
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {isBn
              ? 'এক প্ল্যাটফর্মে তিনটি সংযুক্ত ওয়ার্কফ্লো'
              : 'One platform. Three connected workflows.'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {isBn
              ? 'নিচের ৩টি ট্যাবে ক্লিক করে দেখুন কীভাবে আমাদের বাংলা/Banglish AI এজেন্ট, হেলথকেয়ার ওয়েব স্যুট এবং রিয়েল-টাইম KPI ড্যাশবোর্ড কাজ করে।'
              : 'Switch between the three interactive modules below to inspect how our Bangla/Banglish AI Agent, Healthcare Web Suite, and Real-Time KPI Dashboard operate.'}
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
          <RevealOnScroll className="lg:col-span-4">
            <div className="rounded-3xl border border-[#E6E0D6] bg-white p-6 shadow-[0_20px_55px_rgba(23,32,51,0.1)] sm:p-8">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase">
                {isBn ? 'TNVCORE প্ল্যাটফর্ম' : 'The TNVCore platform'}
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#172033]">
                {isBn
                  ? 'বাস্তব কাজের প্রয়োজনেই তৈরি'
                  : 'Designed for real operational work.'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                {isBn
                  ? 'প্রতিটি মডিউল নির্দিষ্ট কাজ সহজ করে, আর আপনার টিমের দৈনন্দিন প্রক্রিয়ার সঙ্গে যুক্ত থাকে।'
                  : 'Each module handles a focused job while fitting into the workflows your team already runs.'}
              </p>

              <div
                role="tablist"
                aria-label="Choose a product prototype"
                className="mt-7 space-y-2"
              >
                {platformModules.map(({ Icon, tab, title, summary }) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex w-full gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                      activeTab === tab
                        ? 'border-[#B8D7D6] bg-[#F0F7F6]'
                        : 'border-transparent hover:border-[#E6E0D6] hover:bg-[#FBF8F1]'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        activeTab === tab
                          ? 'bg-[#0E7490] text-white'
                          : 'bg-[#E8F1F0] text-[#0E7490]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#172033]">
                        {title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#687486]">
                        {summary}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-7 rounded-2xl bg-[#F4F1EA] p-4 text-xs leading-relaxed text-[#687486]">
                {isBn
                  ? 'ইন্টারঅ্যাক্টিভ প্রোটোটাইপে নমুনা ডেটা ব্যবহার করা হয়েছে।'
                  : 'This interactive prototype uses sample data for demonstration.'}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="min-w-0 rounded-3xl border border-[#E2E5E3] bg-white p-3 shadow-[0_24px_70px_rgba(23,32,51,0.12)] sm:p-5 lg:col-span-8">
            <div className="luminous-border-card rounded-3xl p-5 shadow-2xl sm:p-8 lg:p-10">
            {/* Top Window Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  {activeTab === 'ai-agent'
                    ? 'tnvcore-ai-agent://omnichannel-sandbox'
                    : activeTab === 'healthcare'
                    ? 'tnvcore-health://diagnostic-pdf-dispatcher'
                    : 'tnvcore-bi://executive-kpi-telemetry'}
                </span>
              </div>

              <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#B8C6D6]">
                {isBn ? 'প্রোটোটাইপ সিমুলেশন' : 'Interactive Prototype'}
              </span>
            </div>

            {/* TAB 1: BANGLA / BANGLISH AI AGENT SIMULATOR */}
            {activeTab === 'ai-agent' && (
              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left 7 Cols: Simulated Omnichannel Chat */}
                <div className="lg:col-span-7">
                  <p className="text-xs font-bold tracking-wider text-[#287E83] uppercase">
                    {isBn
                      ? 'যেকোনো একটি কাস্টমার মেসেজে ক্লিক করে লাইভ রিপ্লাই দেখুন:'
                      : 'Click a sample customer message to test instant AI handling:'}
                  </p>

                  {/* Scenario Trigger Buttons */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {scenarios.map((sc, idx) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setSelectedScenarioIdx(idx)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                          idx === selectedScenarioIdx
                            ? 'border-[#287E83] bg-[#287E83]/15 text-white shadow-[0_0_16px_rgba(40,126,131,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {sc.promptLabel}
                      </button>
                    ))}
                  </div>

                  {/* Chat Window */}
                  <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-[#14283C] p-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-slate-400">
                      <span>Facebook Page &amp; WhatsApp Unified Inbox</span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span>24/7 AI Active</span>
                      </span>
                    </div>

                    {/* Customer Bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-md rounded-2xl rounded-tr-sm bg-[#526F8D]/25 px-4 py-3 text-sm text-white">
                        <p className="text-[10px] font-bold text-[#B8C6D6] uppercase">
                          {isBn ? 'ক্রেতা (Customer)' : 'Customer'}
                        </p>
                        <p className="mt-1 leading-relaxed">{activeScenario.customerMsg}</p>
                      </div>
                    </div>

                    {/* AI Agent Bubble */}
                    <div className="flex justify-start">
                      <div className="max-w-md rounded-2xl rounded-tl-sm border border-[#536A8A]/40 bg-[#223A52] px-4 py-3 text-sm text-slate-100">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-[#287E83] uppercase">
                            TNVCore AI Agent ({activeScenario.languageTag})
                          </span>
                          <span className="text-[10px] text-slate-400">0.8s</span>
                        </div>
                        <p className="mt-1.5 leading-relaxed">{activeScenario.aiReply}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 5 Cols: Automated Backend Actions */}
                <div className="space-y-4 lg:col-span-5">
                  <GradientBorderCard className="p-5">
                    <p className="text-xs font-bold tracking-wider text-[#B8C6D6] uppercase">
                      {isBn
                        ? 'ব্যাকএন্ড অটোমেশন অ্যাকশন (Zero Manual Entry)'
                        : 'Triggered Backend Actions (Zero Manual Entry)'}
                    </p>

                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#172B40] p-3">
                        <span className="flex items-center gap-2 text-slate-400">
                          <Bot className="h-4 w-4 text-[#287E83]" aria-hidden="true" />
                          <span>{isBn ? 'শনাক্তকৃত ইন্টেন্ট' : 'Detected Intent'}</span>
                        </span>
                        <span className="font-bold text-white">
                          {activeScenario.detectedIntent}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#172B40] p-3">
                        <span className="flex items-center gap-2 text-slate-400">
                          <Receipt className="h-4 w-4 text-[#536A8A]" aria-hidden="true" />
                          <span>{isBn ? 'অটো ইনভয়েস' : 'Invoice Status'}</span>
                        </span>
                        <span className="font-bold text-[#B8C6D6]">
                          {activeScenario.invoiceId} ({activeScenario.orderAmount})
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#172B40] p-3">
                        <span className="flex items-center gap-2 text-slate-400">
                          <Truck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>{isBn ? 'কুরিয়ার সিঙ্ক' : 'Courier Sync'}</span>
                        </span>
                        <span className="font-bold text-emerald-300">
                          {activeScenario.courierStatus}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#172B40] p-3">
                        <span className="flex items-center gap-2 text-slate-400">
                          <CheckCircle2 className="h-4 w-4 text-[#287E83]" aria-hidden="true" />
                          <span>{isBn ? 'ডাটাবেস ও শিট' : 'Inventory & Sheet'}</span>
                        </span>
                        <span className="font-bold text-slate-200">
                          {activeScenario.sheetStatus}
                        </span>
                      </div>
                    </div>
                  </GradientBorderCard>
                </div>
              </div>
            )}

            {/* TAB 2: HEALTHCARE WEB SUITE (CLINIC PDF LAB REPORT) */}
            {activeTab === 'healthcare' && (
              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left 7 Cols: Digital Lab Report & Rx Card */}
                <div className="lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-[#287E83] uppercase">
                      {isBn ? 'স্যাম্পল রোগীর রিপোর্ট নির্বাচন করুন:' : 'Select Sample Patient Record:'}
                    </span>
                    <div className="flex gap-2">
                      {labCases.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSwitchLabCase(idx)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            idx === selectedCaseIdx
                              ? 'border-[#287E83] bg-[#287E83]/15 text-white'
                              : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                          }`}
                        >
                          {item.patientName}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#14283C] p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <p className="text-xs font-bold text-[#287E83]">
                          {activeLabCase.patientId} · {activeLabCase.ageGender}
                        </p>
                        <h3 className="mt-0.5 text-lg font-bold text-white">
                          {activeLabCase.patientName}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {activeLabCase.sampleTime}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{activeLabCase.doctorName}</span>
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-bold tracking-wider text-slate-300 uppercase">
                      {activeLabCase.testTitle}
                    </p>

                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-slate-400">
                            <th className="py-2 pr-3 font-semibold">
                              {isBn ? 'টেস্ট প্যারামিটার' : 'Parameter'}
                            </th>
                            <th className="py-2 pr-3 font-semibold">
                              {isBn ? 'ফলাফল' : 'Result'}
                            </th>
                            <th className="py-2 pr-3 font-semibold">
                              {isBn ? 'রেফারেন্স' : 'Reference'}
                            </th>
                            <th className="py-2 font-semibold">
                              {isBn ? 'অবস্থা' : 'Status'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-slate-200">
                          {activeLabCase.metrics.map((m) => (
                            <tr key={m.parameter}>
                              <td className="py-2.5 pr-3 font-medium">{m.parameter}</td>
                              <td className="py-2.5 pr-3 font-bold text-white">
                                {m.result}
                              </td>
                              <td className="py-2.5 pr-3 text-slate-400">
                                {m.reference}
                              </td>
                              <td className="py-2.5">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    m.status === 'Normal'
                                      ? 'bg-emerald-500/20 text-emerald-300'
                                      : 'bg-amber-500/20 text-amber-300'
                                  }`}
                                >
                                  {m.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 text-[11px] text-slate-300">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#287E83]" aria-hidden="true" />
                      <span>{activeLabCase.rxNote}</span>
                    </div>
                  </div>
                </div>

                {/* Right 5 Cols: Automated WhatsApp & Email PDF Dispatch */}
                <div className="lg:col-span-5">
                  <GradientBorderCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#287E83]/15 px-3 py-1 text-[11px] font-bold text-[#287E83] uppercase">
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isBn ? 'অটোমেটেড রিপোর্ট ডেলিভারি' : 'Automated Report Dispatch'}
                        </span>
                      </span>

                      <h4 className="mt-3 text-xl font-bold text-white">
                        {isBn
                          ? 'এক ক্লিকে রোগীর WhatsApp ও ইমেইলে PDF পাঠান'
                          : 'Send Verified PDF to Patient WhatsApp & Email'}
                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {isBn
                          ? 'নিবন্ধিত ডাক্তারের অনুমোদনের পর সিস্টেম স্বয়ংক্রিয়ভাবে এনক্রিপ্টেড PDF তৈরি করে রোগীর হোয়াটসঅ্যাপে পাঠিয়ে দেয় এবং অডিট লগ সংরক্ষণ করে।'
                          : 'Once approved by the registered physician, the suite generates an encrypted PDF and dispatches it via WhatsApp and email with full audit logging.'}
                      </p>

                      <div className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#172B40] p-4 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">
                            {isBn ? 'রোগীর সম্মতি (Consent):' : 'Patient Digital Consent:'}
                          </span>
                          <span className="font-bold text-emerald-400">Verified ✓</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">
                            {isBn ? 'সুরক্ষা স্তর:' : 'Security Layer:'}
                          </span>
                          <span className="font-bold text-[#B8C6D6]">RBAC + AES-256</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">
                            {isBn ? 'ডেলিভারি চ্যানেল:' : 'Delivery Channels:'}
                          </span>
                          <span className="font-bold text-white">WhatsApp PDF + Email</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleDispatchPdf}
                        disabled={dispatchState === 'sending'}
                        className="animated-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold tracking-wide text-white uppercase shadow-[0_0_24px_rgba(40,126,131,0.4)] transition-all hover:-translate-y-0.5 disabled:opacity-60"
                      >
                        {dispatchState === 'sending' ? (
                          <>
                            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>
                              {isBn ? 'PDF তৈরি ও পাঠানো হচ্ছে...' : 'Generating & Sending PDF...'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {isBn
                                ? 'WhatsApp-এ PDF রিপোর্ট পাঠান'
                                : 'Test WhatsApp PDF Dispatch'}
                            </span>
                          </>
                        )}
                      </button>

                      {dispatchState === 'sent' && (
                        <div
                          role="status"
                          className="mt-3 rounded-xl border border-emerald-400/40 bg-emerald-950/60 p-3 text-xs text-emerald-200"
                        >
                          <p className="font-bold text-emerald-300">
                            {isBn
                              ? '✓✓ সফলভাবে WhatsApp ও ইমেইলে PDF ডেলিভারি সম্পন্ন!'
                              : '✓✓ Delivered to Patient WhatsApp & Email!'}
                          </p>
                          <p className="mt-0.5 text-[11px] text-emerald-100/80">
                            {isBn
                              ? `ফাইল: ${activeLabCase.patientId}_Report.pdf · অডিট লগ সংরক্ষিত`
                              : `File: ${activeLabCase.patientId}_Report.pdf · Audit Log Recorded`}
                          </p>
                        </div>
                      )}
                    </div>
                  </GradientBorderCard>
                </div>
              </div>
            )}

            {/* TAB 3: REAL-TIME FINANCIAL KPI DASHBOARD */}
            {activeTab === 'kpi-dashboard' && (
              <div className="mt-7 space-y-6">
                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-[#287E83]" aria-hidden="true" />
                    <span>{currentKpi.reconciledCount}</span>
                  </div>

                  <div className="inline-flex rounded-xl border border-white/15 bg-[#14283C] p-1">
                    {(['week', 'month', 'quarter'] as KpiPeriod[]).map((period) => (
                      <button
                        key={period}
                        type="button"
                        onClick={() => setKpiPeriod(period)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                          kpiPeriod === period
                            ? 'bg-[#536A8A] text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {isBn
                          ? kpiPeriodData[period].bnLabel
                          : kpiPeriodData[period].enLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3 KPI Summary Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#14283C] p-5">
                    <p className="text-xs font-semibold text-slate-400">
                      {isBn ? 'মোট বিক্রয় (Gross Revenue)' : 'Gross Revenue'}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-extrabold text-white sm:text-3xl">
                        {currentKpi.revenue}
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-300">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {currentKpi.revenueDelta}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#14283C] p-5">
                    <p className="text-xs font-semibold text-slate-400">
                      {isBn ? 'নিট মুনাফা (Net Profit)' : 'Net Profit & Margin'}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-extrabold text-[#287E83] sm:text-3xl">
                        {currentKpi.netProfit}
                      </span>
                      <span className="rounded-full bg-[#287E83]/15 px-2.5 py-0.5 text-xs font-bold text-[#287E83]">
                        {currentKpi.profitMargin}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#14283C] p-5">
                    <p className="text-xs font-semibold text-slate-400">
                      {isBn ? 'নিট ক্যাশ-ফ্লো (Operating Cash Flow)' : 'Operating Cash Flow'}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-2xl font-extrabold text-[#B8C6D6] sm:text-3xl">
                        {currentKpi.cashFlow}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {isBn ? 'অটো রিকনসাইলড' : 'Auto-Reconciled'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Visual Revenue vs Expense Bar Chart */}
                <div className="rounded-2xl border border-white/10 bg-[#14283C] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-wider text-white uppercase">
                      {isBn
                        ? 'আয় বনাম ব্যয় তুলনামূলক বিশ্লেষণ (Revenue vs. Operating Cost)'
                        : 'Revenue vs. Operating Cost Breakdown'}
                    </p>
                    <div className="flex items-center gap-4 text-[11px] text-slate-300">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-linear-to-t from-[#526F8D] to-[#287E83]" />
                        <span>{isBn ? 'বিক্রয় (Revenue)' : 'Revenue'}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm bg-[#536A8A]/70" />
                        <span>{isBn ? 'ব্যয় (Expense)' : 'Expense'}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid h-48 grid-cols-3 items-end gap-3 border-b border-white/10 pb-3 sm:grid-cols-7">
                    {currentKpi.bars.map((bar) => (
                      <div
                        key={bar.label}
                        className="group flex h-full flex-col items-center justify-end"
                      >
                        <span className="mb-1.5 text-[10px] font-bold text-[#287E83] opacity-85 transition-opacity group-hover:opacity-100">
                          {bar.valueLabel}
                        </span>
                        <div className="flex h-32 w-full max-w-[44px] items-end justify-center gap-1">
                          <div
                            style={{ height: `${bar.revenuePct}%` }}
                            className="w-1/2 rounded-t-md bg-linear-to-t from-[#526F8D] to-[#287E83] transition-all duration-500"
                          />
                          <div
                            style={{ height: `${bar.expensePct}%` }}
                            className="w-1/2 rounded-t-md bg-[#536A8A]/65 transition-all duration-500"
                          />
                        </div>
                        <span className="mt-2 text-[11px] font-semibold text-slate-400">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}