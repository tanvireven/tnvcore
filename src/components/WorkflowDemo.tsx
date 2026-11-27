'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  UserCheck,
  Cpu,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

const STAGE_DURATION_MS = 2600;

interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  summary: string;
  systemAction: string;
  humanOversight: string;
  sampleOutput: string;
  colorHex: string;
}

const workflowDemoContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    pauseBtn: string;
    replayBtn: string;
    runBtn: string;
    resetBtn: string;
    statusRunning: (step: string, label: string) => string;
    statusCompleted: (total: number) => string;
    statusViewing: (step: string, total: number) => string;
    badgeRunning: string;
    badgeVerified: string;
    badgeActive: string;
    badgeReady: string;
    processingPct: (pct: number) => string;
    completedCheck: string;
    inspectingStage: string;
    inspectStage: string;
    stagePrefix: string;
    autoStepping: (current: number, total: number) => string;
    automatedExecLabel: string;
    humanSupervisionLabel: string;
    telemetryTitle: string;
    executionLogTitle: string;
    disclaimer: string;
    stages: WorkflowStage[];
  }
> = {
  en: {
    eyebrow: 'Interactive Pipeline Architecture',
    headline: 'See How TNVCore Automates End-to-End Operations.',
    subheadline:
      'Watch a live request move from Web, Facebook, or WhatsApp intake through Hybrid AI & OCR processing, RBAC database sync, automated WhatsApp/Courier dispatch, and real-time KPI analytics.',
    pauseBtn: 'Pause Simulation',
    replayBtn: 'Replay Live Simulation',
    runBtn: 'Run Live Simulation',
    resetBtn: 'Reset',
    statusRunning: (step, label) => `Executing Stage ${step}: ${label}...`,
    statusCompleted: (total) =>
      `Pipeline Run Complete (${total}/${total} Stages Verified)`,
    statusViewing: (step, total) => `Viewing Stage ${step} of 0${total}`,
    badgeRunning: 'Running',
    badgeVerified: 'Verified',
    badgeActive: 'Active',
    badgeReady: 'Ready',
    processingPct: (pct) => `Processing ${pct}%`,
    completedCheck: 'Completed ✓',
    inspectingStage: 'Inspecting Stage ●',
    inspectStage: 'Inspect Stage →',
    stagePrefix: 'Stage',
    autoStepping: (current, total) =>
      `Auto-stepping pipeline (${current} of ${total})`,
    automatedExecLabel: 'Automated Execution',
    humanSupervisionLabel: 'Human Supervision',
    telemetryTitle: 'Live Telemetry Payload',
    executionLogTitle: 'Pipeline Execution Log',
    disclaimer:
      'Illustrative simulation reflecting TNVCore’s Hybrid Local + Cloud AI, Healthcare Web Suite, and B2B KPI pipeline architecture.',
    stages: [
      {
        id: 'omnichannel-intake',
        step: '01',
        label: 'Omnichannel Intake',
        summary: 'Capture Web, Facebook, WhatsApp & Clinic Requests',
        systemAction:
          'Webhook listeners ingest incoming B2B inquiries, F-commerce orders, or online patient serial & lab test bookings with instant schema validation.',
        humanOversight:
          'Front-desk or operations staff can view and flag priority cases in real time via role-based portals.',
        colorHex: '#22D3EE',
        sampleOutput: `{
  "event": "intake.captured",
  "channels": ["Web", "WhatsApp", "Facebook"],
  "payload_verified": true,
  "encryption": "TLS 1.3"
}`,
      },
      {
        id: 'hybrid-ai-ocr',
        step: '02',
        label: 'Hybrid AI & OCR',
        summary: 'Bangla/Banglish AI Intent & Lab Report OCR',
        systemAction:
          'Hybrid local GPU + cloud AI models classify customer intent in Bangla, English, or Banglish, score B2B leads, and extract structured lab/invoice data via OCR.',
        humanOversight:
          'Registered doctors verify clinical prescriptions and pathology reports; QA specialists review flagged edge cases.',
        colorHex: '#8B5CF6',
        sampleOutput: `{
  "engine": "Hybrid Local GPU + Cloud LLM",
  "languages": ["en", "bn", "banglish"],
  "ocr_extraction": "verified",
  "medical_oversight": "enabled"
}`,
      },
      {
        id: 'rbac-db-sync',
        step: '03',
        label: 'RBAC DB & CRM Sync',
        summary: 'Update Inventory, Commissions, Billing & CRM',
        systemAction:
          'Automatically updates CRM pipelines, pharmacy stock, doctor commission ledgers, and e-commerce inventory inside an AES-256 encrypted database.',
        humanOversight:
          'Strict Role-Based Access Control (RBAC) and immutable audit logs track every record change.',
        colorHex: '#3B82F6',
        sampleOutput: `{
  "db_sync": "committed",
  "access_control": "RBAC_ENFORCED",
  "storage_security": "AES-256 + Daily Backup",
  "duplicate_records": 0
}`,
      },
      {
        id: 'auto-dispatch',
        step: '04',
        label: 'WhatsApp & Courier',
        summary: 'Auto PDF Lab Reports, Invoices & Courier Booking',
        systemAction:
          'Dispatches pathology lab report PDFs directly to patients’ WhatsApp and email, or generates customer invoices and books courier tracking automatically.',
        humanOversight:
          'Delivery logs confirm receipt while staff handle custom follow-up calls or special exceptions.',
        colorHex: '#EC4899',
        sampleOutput: `{
  "whatsapp_pdf_status": "DELIVERED",
  "email_receipt": "SENT",
  "courier_booking": "AUTO_CONFIRMED",
  "manual_copy_paste": 0
}`,
      },
      {
        id: 'kpi-analytics',
        step: '05',
        label: 'Real-Time KPI & Audit',
        summary: 'Live Sales, Cash Flow & Executive P&L Dashboards',
        systemAction:
          'Aggregates operational telemetry into live daily, weekly, and monthly KPI dashboards tracking revenue, cash flow, and clinic or B2B performance.',
        humanOversight:
          'Founders and managers review executive summaries and export audit-ready financial reports anytime.',
        colorHex: '#10B981',
        sampleOutput: `{
  "dashboard_refresh": "REAL_TIME",
  "metrics": ["Revenue", "CashFlow", "P&L"],
  "audit_trail": "COMPLETE",
  "pipeline_health": "100%"
}`,
      },
    ],
  },
  bn: {
    eyebrow: 'ইন্টারঅ্যাক্টিভ পাইপলাইন আর্কিটেকচার',
    headline: 'দেখুন কীভাবে TNVCore পুরো ব্যবসায়িক প্রক্রিয়া স্বয়ংক্রিয় করে',
    subheadline:
      'ওয়েবসাইট, ফেসবুক বা হোয়াটসঅ্যাপ ইনটেক থেকে শুরু করে হাইব্রিড AI ও OCR প্রসেসিং, RBAC ডাটাবেস সিঙ্ক, হোয়াটসঅ্যাপ PDF ডেলিভারি এবং রিয়েল-টাইম KPI ড্যাশবোর্ডের ৫টি ধাপ লাইভ দেখুন।',
    pauseBtn: 'সিমুলেশন বিরতি দিন',
    replayBtn: 'আবার লাইভ দেখুন',
    runBtn: 'লাইভ সিমুলেশন চালান',
    resetBtn: 'রিসেট',
    statusRunning: (step, label) => `ধাপ ${step} চলছে: ${label}...`,
    statusCompleted: (total) =>
      `পাইপলাইন সম্পন্ন (${total}/${total} ধাপ যাচাইকৃত)`,
    statusViewing: (step, total) => `দেখছেন ধাপ ${step} / ০${total}`,
    badgeRunning: 'চলছে',
    badgeVerified: 'যাচাইকৃত',
    badgeActive: 'সক্রিয়',
    badgeReady: 'প্রস্তুত',
    processingPct: (pct) => `প্রসেসিং ${pct}%`,
    completedCheck: 'সম্পন্ন ✓',
    inspectingStage: 'ধাপ পর্যবেক্ষণ ●',
    inspectStage: 'বিস্তারিত দেখুন →',
    stagePrefix: 'ধাপ',
    autoStepping: (current, total) =>
      `স্বয়ংক্রিয় পাইপলাইন চলছে (${current} / ${total})`,
    automatedExecLabel: 'স্বয়ংক্রিয় AI ও সিস্টেম কাজ',
    humanSupervisionLabel: 'হিউম্যান ও চিকিৎসক তত্ত্বাবধান',
    telemetryTitle: 'লাইভ টেলিমেট্রি পেলোড',
    executionLogTitle: 'পাইপলাইন এক্সিকিউশন লগ',
    disclaimer:
      'TNVCore-এর হাইব্রিড লোকাল + ক্লাউড AI, হেলথকেয়ার ওয়েব স্যুট এবং B2B KPI পাইপলাইন আর্কিটেকচারের একটি ইন্টারঅ্যাক্টিভ প্রদর্শনী।',
    stages: [
      {
        id: 'omnichannel-intake',
        step: '০১',
        label: 'মাল্টি-চ্যানেল ইনটেক',
        summary: 'ওয়েব, ফেসবুক, হোয়াটসঅ্যাপ ও ক্লিনিক রিকোয়েস্ট গ্রহণ',
        systemAction:
          'ওয়েবসাইট ফর্ম, ফেসবুক পেজ বা হোয়াটসঅ্যাপ থেকে ক্রেতার অর্ডার, B2B লিড কিংবা রোগীর অনলাইন সিরিয়াল ও ল্যাব টেস্টের তথ্য রিয়েল-টাইমে সংগ্রহ ও যাচাই করা হয়।',
        humanOversight:
          'রোল-বেজড পোর্টালের মাধ্যমে রিসেপশন বা অপারেশনস টিম জরুরি রিকোয়েস্টগুলো সরাসরি পর্যবেক্ষণ করতে পারেন।',
        colorHex: '#22D3EE',
        sampleOutput: `{
  "event": "intake.captured",
  "channels": ["Web", "WhatsApp", "Facebook"],
  "payload_verified": true,
  "encryption": "TLS 1.3"
}`,
      },
      {
        id: 'hybrid-ai-ocr',
        step: '০২',
        label: 'হাইব্রিড AI ও OCR',
        summary: 'বাংলা/Banglish AI এজেন্ট ও ল্যাব রিপোর্ট OCR প্রসেসিং',
        systemAction:
          'লোকাল GPU ও ক্লাউড হাইব্রিড AI মডেলের মাধ্যমে বাংলা, ইংরেজি ও Banglish ভাষায় ক্রেতার প্রশ্নের উত্তর তৈরি, লিড স্কোরিং এবং প্যাথলজি রিপোর্ট OCR প্রসেস করা হয়।',
        humanOversight:
          'ডিজিটাল প্রেসক্রিপশন ও ল্যাব রিপোর্টে নিবন্ধিত চিকিৎসকের তত্ত্বাবধান এবং জটিল কাস্টমার প্রশ্নে হিউম্যান QA নিশ্চিত করা হয়।',
        colorHex: '#8B5CF6',
        sampleOutput: `{
  "engine": "Hybrid Local GPU + Cloud LLM",
  "languages": ["bn", "en", "banglish"],
  "ocr_extraction": "verified",
  "medical_oversight": "enabled"
}`,
      },
      {
        id: 'rbac-db-sync',
        step: '০৩',
        label: 'RBAC ডাটাবেস ও CRM',
        summary: 'ইনভেন্টরি, ডাক্তার কমিশন, বিলিং ও CRM আপডেট',
        systemAction:
          'ম্যানুয়াল এন্ট্রি ছাড়াই AES-256 এনক্রিপ্টেড ডাটাবেসে ফার্মেসি স্টক, ডাক্তারদের কমিশন, ই-কমার্স ইনভেন্টরি এবং CRM সেলস পাইপলাইন স্বয়ংক্রিয়ভাবে আপডেট হয়।',
        humanOversight:
          'কঠোর রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC) এবং অডিট লগের মাধ্যমে প্রতিটি পরিবর্তনের রেকর্ড সুরক্ষিত থাকে।',
        colorHex: '#3B82F6',
        sampleOutput: `{
  "db_sync": "committed",
  "access_control": "RBAC_ENFORCED",
  "storage_security": "AES-256 + Daily Backup",
  "duplicate_records": 0
}`,
      },
      {
        id: 'auto-dispatch',
        step: '০৪',
        label: 'WhatsApp ও কুরিয়ার',
        summary: 'অটো PDF ল্যাব রিপোর্ট, ইনভয়েস ও কুরিয়ার বুকিং',
        systemAction:
          'ল্যাব রিপোর্ট তৈরি হওয়া মাত্রই রোগীর হোয়াটসঅ্যাপ ও ইমেইলে অটোমেটিক PDF পৌঁছে যায় অথবা ক্রেতার ইনভয়েস তৈরি হয়ে কুরিয়ার বুকিং ও ট্র্যাকিং মেসেজ চলে যায়।',
        humanOversight:
          'ডেলিভারি স্ট্যাটাস লগে কনফার্মেশন দেখা যায় এবং বিশেষ প্রয়োজনে সাপোর্ট টিম সরাসরি ফলো-আপ করেন।',
        colorHex: '#EC4899',
        sampleOutput: `{
  "whatsapp_pdf_status": "DELIVERED",
  "email_receipt": "SENT",
  "courier_booking": "AUTO_CONFIRMED",
  "manual_copy_paste": 0
}`,
      },
      {
        id: 'kpi-analytics',
        step: '০৫',
        label: 'রিয়েল-টাইম KPI ও অডিট',
        summary: 'দৈনিক বিক্রয়, নগদ প্রবাহ ও লাভ-ক্ষতির লাইভ ড্যাশবোর্ড',
        systemAction:
          'সমস্ত লেনদেন ও অপারেশনাল ডেটা একত্রিত হয়ে দৈনিক, সাপ্তাহিক ও মাসিক বিক্রয়, ক্যাশ-ফ্লো এবং লাভ-ক্ষতির রিয়েল-টাইম KPI ড্যাশবোর্ড তৈরি করে।',
        humanOversight:
          'প্রতিষ্ঠানের মালিক ও ম্যানেজাররা যেকোনো সময় নির্ভুল আর্থিক ও অপারেশনাল রিপোর্ট পর্যালোচনা ও এক্সপোর্ট করতে পারেন।',
        colorHex: '#10B981',
        sampleOutput: `{
  "dashboard_refresh": "REAL_TIME",
  "metrics": ["Revenue", "CashFlow", "P&L"],
  "audit_trail": "COMPLETE",
  "pipeline_health": "100%"
}`,
      },
    ],
  },
};

export function WorkflowDemo() {
  const { lang } = useLanguage();
  const content = workflowDemoContent[lang];
  const stages = content.stages;

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationCompleted, setSimulationCompleted] = useState(false);
  const [stageProgress, setStageProgress] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAutoStartedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const stageStartTimeRef = useRef<number | null>(null);

  const activeStage = stages[activeStageIndex];

  // Overall pipeline progress percentage (0% to 100%)
  const overallProgress = Math.min(
    100,
    ((activeStageIndex + stageProgress / 100) / stages.length) * 100
  );

  // 1. Auto-start simulation once when section scrolls into view
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || hasAutoStartedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Respect reduced motion: do not auto-start animation without user click
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoStartedRef.current) {
          hasAutoStartedRef.current = true;
          stageStartTimeRef.current = null;
          setIsSimulating(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // 2. 60fps requestAnimationFrame stage progression loop
  useEffect(() => {
    if (!isSimulating) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stageStartTimeRef.current = null;
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const duration = prefersReducedMotion ? 1000 : STAGE_DURATION_MS;

    const tick = (timestamp: number) => {
      if (stageStartTimeRef.current === null) {
        stageStartTimeRef.current = timestamp;
      }

      const elapsed = timestamp - stageStartTimeRef.current;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setStageProgress(pct);

      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        stageStartTimeRef.current = null;
        if (activeStageIndex < stages.length - 1) {
          setStageProgress(0);
          setActiveStageIndex((prev) => prev + 1);
        } else {
          setIsSimulating(false);
          setSimulationCompleted(true);
          setStageProgress(100);
        }
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isSimulating, activeStageIndex, stages.length]);

  const handleStartOrToggleSimulation = () => {
    hasAutoStartedRef.current = true;

    if (isSimulating) {
      setIsSimulating(false);
      return;
    }

    if (simulationCompleted || activeStageIndex === stages.length - 1) {
      setSimulationCompleted(false);
      setActiveStageIndex(0);
      setStageProgress(0);
    }

    stageStartTimeRef.current = null;
    setIsSimulating(true);
  };

  const handleResetSimulation = () => {
    hasAutoStartedRef.current = true;
    setIsSimulating(false);
    setSimulationCompleted(false);
    setActiveStageIndex(0);
    setStageProgress(0);
    stageStartTimeRef.current = null;
  };

  const handleManualStageSelect = (index: number) => {
    hasAutoStartedRef.current = true;
    setIsSimulating(false);
    setSimulationCompleted(false);
    setStageProgress(0);
    stageStartTimeRef.current = null;
    setActiveStageIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      id="workflow-demo"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#080B1A] via-[#131136] to-[#080B1A] py-24 sm:py-28"
    >
      <div className="tech-grid-overlay pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EC4899]/35 bg-[#EC4899]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F472B6] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {content.subheadline}
          </p>

          {/* Simulation Control Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleStartOrToggleSimulation}
              aria-pressed={isSimulating}
              className={`inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-xs font-bold tracking-wide text-white uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                isSimulating
                  ? 'border border-[#EC4899]/60 bg-[#EC4899]/20 shadow-[0_0_25px_rgba(236,72,153,0.4)]'
                  : 'animated-gradient-btn shadow-[0_0_28px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(34,211,238,0.7)]'
              }`}
            >
              {isSimulating ? (
                <>
                  <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>{content.pauseBtn}</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>
                    {simulationCompleted ? content.replayBtn : content.runBtn}
                  </span>
                </>
              )}
            </button>

            {(isSimulating || simulationCompleted || activeStageIndex > 0) && (
              <button
                type="button"
                onClick={handleResetSimulation}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{content.resetBtn}</span>
              </button>
            )}

            {/* Live Status Pill */}
            <div
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#080B1A]/80 px-3.5 py-2.5 text-xs text-slate-300"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isSimulating
                    ? 'animate-ping bg-[#22D3EE]'
                    : simulationCompleted
                    ? 'bg-emerald-400'
                    : 'bg-[#8B5CF6]'
                }`}
              />
              <span>
                {isSimulating
                  ? content.statusRunning(activeStage.step, activeStage.label)
                  : simulationCompleted
                  ? content.statusCompleted(stages.length)
                  : content.statusViewing(activeStage.step, stages.length)}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Wide Animated SVG Signal Pipeline + 5 Interactive Nodes */}
        <div className="relative mt-12">
          {/* Desktop Animated SVG Signal Track */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 hidden h-8 w-full -translate-y-1/2 lg:block"
            viewBox="0 0 1000 32"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pipelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="35%" stopColor="#8B5CF6" />
                <stop offset="70%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            <line
              x1="60"
              y1="16"
              x2="940"
              y2="16"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <line
              x1="60"
              y1="16"
              x2={60 + (880 * overallProgress) / 100}
              y2="16"
              stroke="url(#pipelineGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="60"
              y1="16"
              x2="940"
              y2="16"
              stroke="url(#pipelineGrad)"
              strokeWidth="3"
              className="animate-signal-path"
            />
          </svg>

          <div
            role="tablist"
            aria-label="Workflow demonstration stages"
            className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {stages.map((stage, idx) => {
              const isSelected = idx === activeStageIndex;
              const isCompleted =
                simulationCompleted || idx < activeStageIndex;

              return (
                <RevealOnScroll key={stage.id} delayMs={idx * 90}>
                  <button
                    role="tab"
                    id={`tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${stage.id}`}
                    type="button"
                    onClick={() => handleManualStageSelect(idx)}
                    className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      isSelected
                        ? '-translate-y-1.5 border-[#22D3EE] bg-[#131136]/95 shadow-[0_0_35px_rgba(34,211,238,0.3)]'
                        : isCompleted
                        ? 'border-emerald-400/40 bg-[#0D152C]/90 hover:-translate-y-0.5'
                        : 'border-white/10 bg-[#080B1A]/85 hover:-translate-y-0.5 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold text-white transition-transform duration-300"
                          style={{
                            backgroundColor: isCompleted
                              ? '#10B981'
                              : stage.colorHex,
                          }}
                        >
                          {isCompleted ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            stage.step
                          )}
                        </span>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            isSelected && isSimulating
                              ? 'bg-[#22D3EE]/20 text-[#22D3EE]'
                              : isCompleted
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : isSelected
                              ? 'bg-[#8B5CF6]/25 text-[#C4B5FD]'
                              : 'bg-white/[0.05] text-slate-400'
                          }`}
                        >
                          {isSelected && isSimulating
                            ? content.badgeRunning
                            : isCompleted
                            ? content.badgeVerified
                            : isSelected
                            ? content.badgeActive
                            : content.badgeReady}
                        </span>
                      </div>

                      <p className="mt-4 text-base font-bold text-white">
                        {stage.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-2">
                      <span className="inline-block text-[11px] font-semibold text-[#22D3EE]">
                        {isSelected && isSimulating
                          ? content.processingPct(Math.round(stageProgress))
                          : isCompleted
                          ? content.completedCheck
                          : isSelected
                          ? content.inspectingStage
                          : content.inspectStage}
                      </span>
                    </div>

                    {/* Bottom Animated Stage Progress Bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1 bg-white/5"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#EC4899] transition-[width] duration-75"
                        style={{
                          width: isCompleted
                            ? '100%'
                            : isSelected
                            ? `${stageProgress}%`
                            : '0%',
                        }}
                      />
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Stage Inspector Console */}
        <RevealOnScroll className="mt-8">
          <div
            role="tabpanel"
            id={`panel-${activeStage.id}`}
            aria-labelledby={`tab-${activeStage.id}`}
            className="luminous-border-card rounded-3xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-[#22D3EE]">
                    <span>
                      {content.stagePrefix} {activeStage.step}
                    </span>
                    <span>·</span>
                    <span>{activeStage.label}</span>
                  </div>

                  {isSimulating && (
                    <span className="text-xs font-semibold text-[#C4B5FD]">
                      {content.autoStepping(
                        activeStageIndex + 1,
                        stages.length
                      )}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {activeStage.summary}
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#080B1A]/80 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#C4B5FD] uppercase">
                      <Cpu className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                      <span>{content.automatedExecLabel}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {activeStage.systemAction}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#080B1A]/80 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#22D3EE] uppercase">
                      <UserCheck
                        className="h-4 w-4 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{content.humanSupervisionLabel}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {activeStage.humanOversight}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Telemetry Payload & Execution Stream */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#050711] p-5 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 text-slate-400">
                    <span className="flex items-center gap-2">
                      <Terminal
                        className="h-4 w-4 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{content.telemetryTitle}</span>
                    </span>
                    <span className="rounded bg-[#22D3EE]/15 px-2 py-0.5 text-[10px] text-[#22D3EE]">
                      {isSimulating ? 'STREAMING' : 'JSON'}
                    </span>
                  </div>

                  <pre className="mt-4 overflow-x-auto leading-relaxed text-slate-200">
                    {activeStage.sampleOutput}
                  </pre>

                  {/* Cumulative Execution Checklist */}
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      {content.executionLogTitle}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[11px]">
                      {stages.slice(0, activeStageIndex + 1).map((s, idx) => {
                        const done =
                          simulationCompleted || idx < activeStageIndex;
                        return (
                          <li
                            key={s.id}
                            className="flex items-center justify-between text-slate-300"
                          >
                            <span className="flex items-center gap-1.5">
                              <CheckCircle2
                                className={`h-3.5 w-3.5 ${
                                  done ? 'text-emerald-400' : 'text-[#22D3EE]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>
                                [{s.step}] {s.label}
                              </span>
                            </span>
                            <span
                              className={
                                done ? 'text-emerald-400' : 'text-[#22D3EE]'
                              }
                            >
                              {done ? 'OK' : 'ACTIVE'}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <p className="mt-5 text-center text-xs text-slate-400">
          {content.disclaimer}
        </p>
      </div>
    </section>
  );
}