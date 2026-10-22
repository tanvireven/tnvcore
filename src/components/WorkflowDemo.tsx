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
import { siteConfig } from '@/config/site';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';

const STAGE_DURATION_MS = 2600;

export function WorkflowDemo() {
  const stages = siteConfig.workflowDemo.stages;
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
            <span>Interactive Pipeline Architecture</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.workflowDemo.headline}
          </h2>
          <p className="mt-4 text-base text-slate-300">
            {siteConfig.workflowDemo.subheadline}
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
                  <span>Pause Simulation</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>
                    {simulationCompleted
                      ? 'Replay Live Simulation'
                      : 'Run Live Simulation'}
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
                <span>Reset</span>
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
                  ? `Executing Stage ${activeStage.step}: ${activeStage.label}...`
                  : simulationCompleted
                  ? 'Pipeline Run Complete (5/5 Stages Verified)'
                  : `Viewing Stage ${activeStage.step} of 0${stages.length}`}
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
                            ? 'Running'
                            : isCompleted
                            ? 'Verified'
                            : isSelected
                            ? 'Active'
                            : 'Ready'}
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
                          ? `Processing ${Math.round(stageProgress)}%`
                          : isCompleted
                          ? 'Completed ✓'
                          : isSelected
                          ? 'Inspecting Stage ●'
                          : 'Inspect Stage →'}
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
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-[#22D3EE]">
                    <span>Stage {activeStage.step}</span>
                    <span>·</span>
                    <span>{activeStage.label}</span>
                  </div>

                  {isSimulating && (
                    <span className="text-xs font-semibold text-[#C4B5FD]">
                      Auto-stepping pipeline ({activeStageIndex + 1} of{' '}
                      {stages.length})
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
                      <span>Automated Execution</span>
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
                      <span>Human Supervision</span>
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
                      <span>Live Telemetry Payload</span>
                    </span>
                    <span className="rounded bg-[#22D3EE]/15 px-2 py-0.5 text-[10px] text-[#22D3EE]">
                      {isSimulating ? 'STREAMING' : 'JSON'}
                    </span>
                  </div>

                  <pre className="mt-4 overflow-x-auto text-slate-200 leading-relaxed">
                    {activeStage.sampleOutput}
                  </pre>

                  {/* Cumulative Execution Checklist */}
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      Pipeline Execution Log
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
          {siteConfig.workflowDemo.disclaimer}
        </p>
      </div>
    </section>
  );
}