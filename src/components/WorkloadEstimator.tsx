'use client';

import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Check,
  Sparkles,
  ArrowRight,
  Clock,
  Layers,
  Users,
  RotateCcw,
} from 'lucide-react';
import {
  RevealOnScroll,
  GradientBorderCard,
} from '@/components/ui/AnimatedBackgrounds';
import type { ContactFormValues } from '@/lib/validations/contact';

export interface EstimableTask {
  id: string;
  label: string;
  category: string;
  baseWeeklyHours: number;
  automationApproach: string;
  accentColor: string;
}

const ESTIMABLE_TASKS: EstimableTask[] = [
  {
    id: 'lead-capture-crm',
    label: 'Lead Capture & CRM Data Entry',
    category: 'CRM & Lead Ops',
    baseWeeklyHours: 4,
    automationApproach: 'Webhook form-to-CRM sync + deduplication rules',
    accentColor: '#287E83',
  },
  {
    id: 'recurring-kpi-reports',
    label: 'Weekly Client or Executive KPI Reports',
    category: 'Reporting & BI',
    baseWeeklyHours: 5,
    automationApproach: 'Automated Sheets/Excel data pulls + VA verification',
    accentColor: '#536A8A',
  },
  {
    id: 'inbox-task-triage',
    label: 'Inbox Triage & Follow-Up Task Creation',
    category: 'Managed VA + AI',
    baseWeeklyHours: 4,
    automationApproach: 'AI-assisted classification + human task assignment',
    accentColor: '#2563EB',
  },
  {
    id: 'client-onboarding-docs',
    label: 'Client Onboarding Folders & Checklists',
    category: 'Workflow Automation',
    baseWeeklyHours: 3,
    automationApproach: 'Automated workspace provisioning + document prep',
    accentColor: '#526F8D',
  },
  {
    id: 'spreadsheet-cleanup',
    label: 'Spreadsheet Consolidation & Data Hygiene',
    category: 'Data Operations',
    baseWeeklyHours: 4,
    automationApproach: 'Scheduled validation scripts + managed VA cleanup',
    accentColor: '#287E83',
  },
  {
    id: 'pipeline-followup-tracking',
    label: 'Sales Pipeline Updates & Stale-Lead Alerts',
    category: 'CRM & Lead Ops',
    baseWeeklyHours: 3,
    automationApproach: 'Automated stage SLA alerts + weekly pipeline audit',
    accentColor: '#536A8A',
  },
];

const TEAM_SCALES = [
  { id: 'solo', label: 'Solo / 1–3 Team Members', multiplier: 1 },
  { id: 'small', label: '4–10 Team Members', multiplier: 1.5 },
  { id: 'scaling', label: '11–25+ Team Members', multiplier: 2.2 },
] as const;

interface WorkloadEstimatorProps {
  onApplyRecommendation: (
    serviceOption: ContactFormValues['service'],
    summaryNote: string
  ) => void;
}

interface WorkloadCalculation {
  chosenTasks: EstimableTask[];
  scaledWeeklyHours: number;
  scaledMonthlyHours: number;
  recommendedTier: ContactFormValues['service'];
  tierBadge: string;
  tierPriceNote: string;
  rationale: string;
}

export function WorkloadEstimator({
  onApplyRecommendation,
}: WorkloadEstimatorProps) {
  const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([
    'lead-capture-crm',
    'recurring-kpi-reports',
  ]);
  const [teamScaleId, setTeamScaleId] =
    useState<(typeof TEAM_SCALES)[number]['id']>('small');

  const activeScale =
    TEAM_SCALES.find((s) => s.id === teamScaleId) ?? TEAM_SCALES[0];

  const toggleTask = (id: string) => {
    setSelectedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetSelection = () => {
    setSelectedTaskIds(['lead-capture-crm', 'recurring-kpi-reports']);
    setTeamScaleId('small');
  };

  const calculation = useMemo<WorkloadCalculation>(() => {
    const chosenTasks = ESTIMABLE_TASKS.filter((t) =>
      selectedTaskIds.includes(t.id)
    );

    const rawWeeklyHours = chosenTasks.reduce(
      (sum, task) => sum + task.baseWeeklyHours,
      0
    );

    const scaledWeeklyHours = Math.round(
      rawWeeklyHours * activeScale.multiplier
    );
    const scaledMonthlyHours = scaledWeeklyHours * 4;

    // Determine practical TNVCore starting recommendation based on scope
    if (chosenTasks.length === 0) {
      return {
        chosenTasks,
        scaledWeeklyHours: 0,
        scaledMonthlyHours: 0,
        recommendedTier: 'General Discovery Inquiry',
        tierBadge: 'Select Tasks to Scope',
        tierPriceNote: 'Custom Discovery Call',
        rationale:
          'Toggle one or more repetitive operational tasks on the left to generate a practical workflow and starting package recommendation.',
      };
    }

    if (chosenTasks.length === 1 && scaledWeeklyHours <= 6) {
      return {
        chosenTasks,
        scaledWeeklyHours,
        scaledMonthlyHours,
        recommendedTier: 'Workflow Sprint ($199 Pilot)',
        tierBadge: 'Recommended Pilot: Workflow Sprint',
        tierPriceNote: 'Starting at $199 one-time',
        rationale:
          'Because you are targeting a single focused bottleneck, a one-time Workflow Sprint is the most practical way to automate, test, and document this process first.',
      };
    }

    if (scaledWeeklyHours <= 16) {
      return {
        chosenTasks,
        scaledWeeklyHours,
        scaledMonthlyHours,
        recommendedTier: 'Managed Operations Retainer',
        tierBadge: 'Recommended: Managed Operations',
        tierPriceNote: 'Starting at $349/month',
        rationale:
          'Your workload combines multi-tool automation with recurring weekly upkeep. Managed Operations pairs automated pipelines with dependable virtual assistant delivery.',
      };
    }

    return {
      chosenTasks,
      scaledWeeklyHours,
      scaledMonthlyHours,
      recommendedTier: 'Managed Operations Retainer',
      tierBadge: 'Recommended: Growth Operations',
      tierPriceNote: 'Starting at $699/month',
      rationale:
        'With higher-volume weekly coordination across multiple workflows and reports, Growth Operations provides expanded VA capacity, active monitoring, and multi-source reporting.',
    };
  }, [selectedTaskIds, activeScale]);

  const handleSendToContactForm = () => {
    const taskNames = calculation.chosenTasks.map((t) => t.label).join(', ');
    const summaryNote =
      calculation.chosenTasks.length > 0
        ? `Estimated manual workload: ~${calculation.scaledWeeklyHours} hrs/week (${activeScale.label}). Tasks to streamline: ${taskNames}. Interested in discussing: ${calculation.tierBadge.replace('Recommended: ', '')}.`
        : '';

    onApplyRecommendation(calculation.recommendedTier, summaryNote);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="estimator"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#172B40] via-[#20364C] to-[#12263A] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-band-1 pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#287E83]/35 bg-[#287E83]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#287E83] uppercase">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Workload &amp; Scope Estimator</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Estimate Your Weekly Operational Load.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Select the recurring tasks your team currently handles manually to see your estimated weekly workload and a practical TNVCore starting architecture.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Task Toggles & Team Size Selector */}
          <RevealOnScroll className="lg:col-span-7 space-y-6">
            {/* Step 1: Team Size Multiplier */}
            <div className="rounded-2xl border border-white/10 bg-[#172B40]/85 p-5 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#B8C6D6] uppercase">
                  <Users className="h-4 w-4 text-[#536A8A]" aria-hidden="true" />
                  <span>1. Select Your Operational Volume / Team Scale</span>
                </span>
                <button
                  type="button"
                  onClick={resetSelection}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div
                role="radiogroup"
                aria-label="Team scale"
                className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
              >
                {TEAM_SCALES.map((scale) => {
                  const active = scale.id === teamScaleId;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTeamScaleId(scale.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83] ${
                        active
                          ? 'border-[#287E83] bg-[#287E83]/15 text-white shadow-[0_0_20px_rgba(40,126,131,0.2)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Repetitive Task Checkboxes */}
            <div className="rounded-2xl border border-white/10 bg-[#172B40]/85 p-5 backdrop-blur-xl">
              <p className="text-xs font-bold tracking-wider text-[#287E83] uppercase">
                2. Toggle Repetitive Tasks Slowing Your Team Down
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ESTIMABLE_TASKS.map((task) => {
                  const isChecked = selectedTaskIds.includes(task.id);
                  const adjustedHrs = Math.round(
                    task.baseWeeklyHours * activeScale.multiplier
                  );

                  return (
                    <button
                      key={task.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleTask(task.id)}
                      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83] ${
                        isChecked
                          ? 'border-[#536A8A] bg-[#223A52]/95 shadow-[0_0_25px_rgba(83,106,138,0.22)]'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                            {task.category}
                          </span>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              isChecked
                                ? 'border-[#287E83] bg-[#287E83] text-[#172B40]'
                                : 'border-white/20 bg-transparent'
                            }`}
                          >
                            {isChecked && (
                              <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                            )}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-bold text-white">
                          {task.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {task.automationApproach}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px]">
                        <span className="text-slate-400">Typical manual load:</span>
                        <span className="font-bold text-[#287E83]">
                          ~{adjustedHrs} hrs/wk
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: Live Telemetry Output & Recommended Architecture */}
          <RevealOnScroll delayMs={140} className="lg:col-span-5">
            <GradientBorderCard className="p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#287E83] uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Live Scope Estimate</span>
                </span>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                  {calculation.chosenTasks.length} of {ESTIMABLE_TASKS.length} Selected
                </span>
              </div>

              {/* Hours Counter Display */}
              <div
                aria-live="polite"
                className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#14283C]/90 p-5"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-[#287E83]" aria-hidden="true" />
                    <span>Weekly Manual Load</span>
                  </div>
                  <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                    ~{calculation.scaledWeeklyHours}{' '}
                    <span className="text-base font-semibold text-[#287E83]">
                      hrs/wk
                    </span>
                  </p>
                </div>

                <div className="border-l border-white/10 pl-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Monthly Manual Load</span>
                  </div>
                  <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                    ~{calculation.scaledMonthlyHours}{' '}
                    <span className="text-base font-semibold text-[#7DD3FC]">
                      hrs/mo
                    </span>
                  </p>
                </div>
              </div>

              {/* Recommended TNVCore Architecture */}
              <div className="mt-6 rounded-2xl border border-[#536A8A]/40 bg-[#223A52]/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold tracking-wider text-[#B8C6D6] uppercase">
                    {calculation.tierBadge}
                  </span>
                  <span className="rounded-full bg-[#287E83]/15 px-2.5 py-0.5 text-xs font-bold text-[#287E83]">
                    {calculation.tierPriceNote}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-200">
                  {calculation.rationale}
                </p>

                {calculation.chosenTasks.length > 0 && (
                  <div className="mt-4 border-t border-white/10 pt-3.5">
                    <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                      Recommended Implementation Modules:
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {calculation.chosenTasks.map((task) => (
                        <li
                          key={task.id}
                          className="flex items-start gap-2 text-xs text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#287E83]"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="text-white">{task.label}:</strong>{' '}
                            {task.automationApproach}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Action Button -> Pre-fills Contact Form */}
              <div className="mt-6">
                <button
                  type="button"
                  disabled={calculation.chosenTasks.length === 0}
                  onClick={handleSendToContactForm}
                  className="animated-gradient-btn group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-[0_0_28px_rgba(83,106,138,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(40,126,131,0.7)] disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83]"
                >
                  <span>Scope This Workflow in Inquiry Form</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
                Illustrative workload estimate based on typical B2B administrative benchmarks. Actual time saved depends on your existing software stack and workflow complexity.
              </p>
            </GradientBorderCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}