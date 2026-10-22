'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  contactFormSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from '@/lib/validations/contact';
import {
  AnimatedAurora,
  ParticleField,
  RevealOnScroll,
} from '@/components/ui/AnimatedBackgrounds';

interface ContactSectionProps {
  selectedService?: string;
  onSelectService?: (serviceName: string) => void;
}

export function ContactSection({
  selectedService,
  onSelectService,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    service: 'AI Workflow Automation',
    problemDescription: '',
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverMessage, setServerMessage] = useState('');

  const serviceValue =
    selectedService &&
    SERVICE_OPTIONS.includes(selectedService as (typeof SERVICE_OPTIONS)[number])
      ? (selectedService as ContactFormValues['service'])
      : formData.service;

  const handlePrimaryCTA = () => {
    if (siteConfig.integrations.bookingUrl) {
      window.open(siteConfig.integrations.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    document.getElementById('contact-name')?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setServerMessage('');

    const parsed = contactFormSchema.safeParse({
      ...formData,
      service: serviceValue,
    });
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flat.name?.[0],
        email: flat.email?.[0],
        company: flat.company?.[0],
        service: flat.service?.[0],
        problemDescription: flat.problemDescription?.[0],
      });
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setStatus('success');
        setServerMessage(result.message);
        setFormData({
          name: '',
          email: '',
          company: '',
          service: 'AI Workflow Automation',
          problemDescription: '',
        });
        onSelectService?.('AI Workflow Automation');
      } else {
        setStatus('error');
        setServerMessage(
          result.message || 'Unable to submit your inquiry at this time.'
        );
      }
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error while attempting to reach /api/contact. Verify your server endpoint configuration.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="animated-mesh-bg scroll-mt-20 relative overflow-hidden py-24 text-white sm:py-32"
    >
      <AnimatedAurora variant="cta" />
      <ParticleField density={22} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Dramatic Final CTA */}
          <RevealOnScroll className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ready to Transform Operations</span>
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              {siteConfig.finalCta.headline}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {siteConfig.finalCta.supportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handlePrimaryCTA}
                className="animated-gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all hover:-translate-y-0.5"
              >
                <span>{siteConfig.finalCta.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center rounded-xl border border-white/20 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#22D3EE]/60 hover:bg-white/12"
              >
                {siteConfig.finalCta.secondaryCta}
              </a>
            </div>

            <div className="mt-10 rounded-2xl border border-white/15 bg-[#080B1A]/75 p-6 backdrop-blur-xl">
              <p className="text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                How We Scope Your Inquiry
              </p>
              <ol className="mt-4 space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/25 font-bold text-[#C4B5FD]">
                    01
                  </span>
                  <span>We review your current tools and repetitive bottleneck description.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#22D3EE]/25 font-bold text-[#22D3EE]">
                    02
                  </span>
                  <span>We map a practical pilot or monthly managed operations plan.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EC4899]/25 font-bold text-[#F472B6]">
                    03
                  </span>
                  <span>You receive clear deliverables, timeline, and transparent pricing.</span>
                </li>
              </ol>
            </div>
          </RevealOnScroll>

          {/* Right Column: Luminous Validated Form */}
          <RevealOnScroll delayMs={140} className="lg:col-span-7">
            <form
              id="inquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="luminous-border-card rounded-3xl p-6 shadow-2xl sm:p-9"
            >
              <h3 className="text-2xl font-bold text-white">
                Start Your Automation Inquiry
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                All required fields (*) are validated with Zod before server dispatch.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080B1A]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                    placeholder="Alex Morgan"
                  />
                  {fieldErrors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-[#F472B6]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080B1A]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                    placeholder="alex@company.com"
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-[#F472B6]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Company Name <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080B1A]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                    placeholder="Northstar Agency"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Service of Interest *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={serviceValue}
                    onChange={(e) => {
                      const service = e.target.value as ContactFormValues['service'];
                      setFormData({
                        ...formData,
                        service,
                      });
                      onSelectService?.(service);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080B1A]/90 px-4 py-3 text-sm text-white focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#080B1A] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-problem"
                  className="block text-xs font-semibold text-slate-200"
                >
                  Brief Description of the Operational Problem *
                </label>
                <textarea
                  id="contact-problem"
                  name="problemDescription"
                  rows={4}
                  required
                  value={formData.problemDescription}
                  onChange={(e) =>
                    setFormData({ ...formData, problemDescription: e.target.value })
                  }
                  aria-invalid={Boolean(fieldErrors.problemDescription)}
                  aria-describedby={
                    fieldErrors.problemDescription ? 'problem-error' : undefined
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#080B1A]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30"
                  placeholder="Tell us which repetitive tasks, CRM workflows, or spreadsheets you want to automate..."
                />
                {fieldErrors.problemDescription && (
                  <p id="problem-error" className="mt-1.5 text-xs text-[#F472B6]">
                    {fieldErrors.problemDescription}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="animated-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)] transition-all hover:shadow-[0_0_38px_rgba(34,211,238,0.7)] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Validating &amp; Sending...</span>
                    </>
                  ) : (
                    <span>{siteConfig.finalCta.primaryCta}</span>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/40 bg-emerald-950/70 p-4 text-xs text-emerald-100"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{serverMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/70 p-4 text-xs text-rose-100"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                    aria-hidden="true"
                  />
                  <span>{serverMessage}</span>
                </div>
              )}
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}