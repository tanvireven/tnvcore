'use client';

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowRight,
  MapPin,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  contactFormSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from '@/lib/validations/contact';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

interface ContactSectionProps {
  selectedService?: ContactFormValues['service'];
  onSelectService?: (serviceName: ContactFormValues['service']) => void;
}

const contactContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    scopeTitle: string;
    steps: [string, string, string];
    officeLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyOptional: string;
    companyPlaceholder: string;
    serviceLabel: string;
    problemLabel: string;
    problemPlaceholder: string;
    submittingLabel: string;
    networkError: string;
    genericError: string;
  }
> = {
  en: {
    eyebrow: 'Ready to Transform Operations',
    headline: 'Automate Your Workflows & Scale With Confidence.',
    supportingCopy:
      'Whether you need a Healthcare Web Suite for your clinic, a 24/7 multilingual AI sales agent, or custom B2B KPI dashboards, share your workflow and we will map out a clear solution.',
    primaryCta: 'Start Your Project Inquiry',
    secondaryCta: 'View Packages & Pricing',
    scopeTitle: 'How We Scope Your Inquiry',
    steps: [
      'We review your current clinic, SME, or B2B workflow and existing tools.',
      'We design a tailored pilot, Healthcare Web Suite, or automation architecture.',
      'You receive a clear implementation roadmap, demo, and transparent pricing.',
    ],
    officeLabel: 'Chowdala, Gomastapur, Chapainawabganj, Bangladesh',
    formTitle: 'Start Your Automation Inquiry',
    formSubtitle:
      'Tell us about your project—our engineering team responds directly from tnvcore@gmail.com.',
    nameLabel: 'Full Name *',
    namePlaceholder: 'Alex Morgan',
    emailLabel: 'Work Email *',
    emailPlaceholder: 'alex@company.com',
    companyLabel: 'Company / Clinic Name',
    companyOptional: '(Optional)',
    companyPlaceholder: 'Northstar Clinic / Agency',
    serviceLabel: 'Service of Interest *',
    problemLabel: 'Brief Description of Your Operational Needs *',
    problemPlaceholder:
      'Describe the workflows, clinic processes, customer support channels, or KPI dashboards you want to automate...',
    submittingLabel: 'Validating & Sending...',
    networkError:
      'Network error while attempting to reach /api/contact. Please check your connection and try again.',
    genericError: 'Unable to submit your inquiry at this time.',
  },
  bn: {
    eyebrow: 'অটোমেশন ও সফটওয়্যার সলিউশন',
    headline: 'আপনার ব্যবসাকে করুন আরও গতিশীল ও স্বয়ংক্রিয়',
    supportingCopy:
      'আপনার ক্লিনিক বা ডায়াগনস্টিক সেন্টারের জন্য হেলথকেয়ার ওয়েব স্যুট, ২৪/৭ বাংলা/Banglish AI সেলস এজেন্ট কিংবা রিয়েল-টাইম KPI ড্যাশবোর্ড—আপনার প্রয়োজনটি আমাদের জানান।',
    primaryCta: 'প্রজেক্ট ইনকোয়ারি পাঠান',
    secondaryCta: 'প্যাকেজ ও মূল্য দেখুন',
    scopeTitle: 'আমরা যেভাবে আপনার প্রজেক্ট পরিকল্পনা করি',
    steps: [
      'আপনার ক্লিনিক, অনলাইন শপ বা প্রতিষ্ঠানের বর্তমান কাজের ধরন ও টুলস বিশ্লেষণ করা হয়।',
      'আপনার বাজেট ও চাহিদা অনুযায়ী কাস্টম সফটওয়্যার বা AI অটোমেশন আর্কিটেকচার তৈরি করা হয়।',
      'সুনির্দিষ্ট সময়সীমা, লাইভ ডেমো এবং স্বচ্ছ বাণিজ্যিক প্রস্তাবনা প্রদান করা হয়।',
    ],
    officeLabel: 'চৌডালা, গোমস্তাপুর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ',
    formTitle: 'আপনার প্রজেক্টের তথ্য দিন',
    formSubtitle:
      'নিচের ফর্মটি পূরণ করলে আমাদের ইঞ্জিনিয়ারিং টিম সরাসরি আপনার ইমেইলে যোগাযোগ করবে।',
    nameLabel: 'আপনার নাম *',
    namePlaceholder: 'মোঃ তানভীর হোসেন',
    emailLabel: 'ইমেইল ঠিকানা *',
    emailPlaceholder: 'name@company.com',
    companyLabel: 'প্রতিষ্ঠান / ক্লিনিকের নাম',
    companyOptional: '(ঐচ্ছিক)',
    companyPlaceholder: 'রহনপুর ডায়াগনস্টিক সেন্টার / শপ',
    serviceLabel: 'কাঙ্ক্ষিত সার্ভিস *',
    problemLabel: 'আপনার প্রয়োজন বা সমস্যার সংক্ষিপ্ত বিবরণ *',
    problemPlaceholder:
      'ক্লিনিক ম্যানেজমেন্ট, হোয়াটসঅ্যাপ ল্যাব রিপোর্ট, ২৪/৭ AI কাস্টমার সাপোর্ট বা KPI ড্যাশবোর্ড—কী ধরনের সিস্টেম চান তা লিখুন...',
    submittingLabel: 'পাঠানো হচ্ছে...',
    networkError:
      'সার্ভারের সাথে সংযোগ স্থাপন করা যাচ্ছে না। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
    genericError: 'এই মুহূর্তে আপনার বার্তাটি পাঠানো সম্ভব হচ্ছে না।',
  },
};

function getLocalizedServiceOptionLabel(
  option: ContactFormValues['service'],
  lang: Lang
): string {
  if (lang === 'en') return option;

  const bnMap: Partial<Record<ContactFormValues['service'], string>> = {
    'AI Workflow Automation': 'AI ওয়ার্কফ্লো অটোমেশন ও এজেন্ট',
    'Managed Virtual Assistance': 'ম্যানেজড ভার্চুয়াল অ্যাসিস্ট্যান্স',
    'CRM and Lead Operations': 'CRM ও সেলস পাইপলাইন অটোমেশন',
    'Reporting and Business Intelligence': 'রিয়েল-টাইম KPI ড্যাশবোর্ড ও রিপোর্টিং',
    'Workflow Sprint ($199 Pilot)': 'ওয়ার্কফ্লো স্প্রিন্ট ($199 পাইলট)',
    'Managed Operations Retainer': 'ম্যানেজড অপারেশনস রিটেইনার',
    'General Discovery Inquiry': 'হেলথকেয়ার ওয়েব স্যুট / কাস্টম সফটওয়্যার',
  };

  return bnMap[option] || option;
}

export function ContactSection({
  selectedService,
  onSelectService,
}: ContactSectionProps) {
  const { lang } = useLanguage();
  const content = contactContent[lang];
  const websiteRef = useRef<HTMLInputElement>(null);

  const defaultOption = (SERVICE_OPTIONS[0] ||
    'AI Workflow Automation') as ContactFormValues['service'];

  const [formData, setFormData] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    service: defaultOption,
    problemDescription: '',
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverMessage, setServerMessage] = useState('');

  const serviceValue = selectedService ?? formData.service;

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
        body: JSON.stringify({
          ...parsed.data,
          website: websiteRef.current?.value ?? '',
        }),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setStatus('success');
        setServerMessage(
          lang === 'bn'
            ? 'ধন্যবাদ! আপনার ইনকোয়ারি জমা হয়েছে। আমরা শিগগিরই আপনার সঙ্গে যোগাযোগ করব।'
            : result.message
        );
        setFormData({
          name: '',
          email: '',
          company: '',
          service: defaultOption,
          problemDescription: '',
        });
        if (websiteRef.current) websiteRef.current.value = '';
        onSelectService?.(defaultOption);
      } else {
        setStatus('error');
        setServerMessage(result.message || content.genericError);
      }
    } catch (error) {
      console.error('Contact form request failed:', error);
      setStatus('error');
      setServerMessage(content.networkError);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 relative overflow-hidden bg-[#EFF8FB] py-24 text-[#1F2A44] sm:py-32"
    >

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Dramatic Final CTA */}
          <RevealOnScroll className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#287E83] uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1F2A44] sm:text-5xl lg:leading-[1.1]">
              {content.headline}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#1F2A44]/75 sm:text-lg">
              {content.supportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handlePrimaryCTA}
                className="animated-gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(83,106,138,0.5)] transition-all hover:-translate-y-0.5"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center rounded-xl border border-[#CBD9E3] bg-white px-6 py-3.5 text-sm font-semibold text-[#1F2A44] transition-colors hover:border-[#0E7490] hover:text-[#0E7490]"
              >
                {content.secondaryCta}
              </a>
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  ref={websiteRef}
                  id="contact-website"
                  name="website"
                  type="text"
                  autoComplete="off"
                  tabIndex={-1}
                />
              </div>
              <h3 className="text-2xl font-bold text-white">
                {content.formTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                {content.formSubtitle}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {content.nameLabel}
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#172B40]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#287E83] focus:outline-none focus:ring-2 focus:ring-[#287E83]/30"
                    placeholder={content.namePlaceholder}
                  />
                  {fieldErrors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-[#7DD3FC]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {content.emailLabel}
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#172B40]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#287E83] focus:outline-none focus:ring-2 focus:ring-[#287E83]/30"
                    placeholder={content.emailPlaceholder}
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-[#7DD3FC]">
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
                    {content.companyLabel}{' '}
                    <span className="font-normal text-slate-400">
                      {content.companyOptional}
                    </span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#172B40]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#287E83] focus:outline-none focus:ring-2 focus:ring-[#287E83]/30"
                    placeholder={content.companyPlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    {content.serviceLabel}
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#172B40]/90 px-4 py-3 text-sm text-white focus:border-[#287E83] focus:outline-none focus:ring-2 focus:ring-[#287E83]/30"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#172B40] text-white"
                      >
                        {getLocalizedServiceOptionLabel(option, lang)}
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
                  {content.problemLabel}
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
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#172B40]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#287E83] focus:outline-none focus:ring-2 focus:ring-[#287E83]/30"
                  placeholder={content.problemPlaceholder}
                />
                {fieldErrors.problemDescription && (
                  <p id="problem-error" className="mt-1.5 text-xs text-[#7DD3FC]">
                    {fieldErrors.problemDescription}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="animated-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-[0_0_28px_rgba(83,106,138,0.45)] transition-all hover:shadow-[0_0_38px_rgba(40,126,131,0.7)] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83]"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{content.submittingLabel}</span>
                    </>
                  ) : (
                    <span>{content.primaryCta}</span>
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]"
                  aria-hidden="true"
                />
                <p>
                  {lang === 'bn'
                    ? 'আপনার তথ্য কীভাবে ব্যবহার করা হয়, তা জানতে'
                    : 'Learn how we handle your information in our'}{' '}
                  <a
                    href="/privacy-policy"
                    className="font-semibold text-[#7DD3FC] underline-offset-4 hover:underline"
                  >
                    {lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
                  </a>
                  {lang === 'bn' ? ' দেখুন।' : '.'}
                </p>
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

        <RevealOnScroll className="mt-8">
          <div className="rounded-3xl border border-[#E2E5E3] bg-[#FBF8F1] p-6 shadow-[0_18px_48px_rgba(23,32,51,0.08)] sm:p-8">
            <h3 className="text-xl font-semibold tracking-tight text-[#172033] sm:text-2xl">
              {content.scopeTitle}
            </h3>
            <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
              {content.steps.map((step, index) => (
                <li
                  key={step}
                  className="card-hover flex h-full items-start gap-3 rounded-2xl border border-[#E6E0D6] bg-white p-4 sm:p-5"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F1F0] text-xs font-bold text-[#0E7490]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-[#526174]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#E6E0D6] pt-5 text-xs text-[#526174] sm:flex-row sm:items-center sm:gap-8">
              <a
                href="mailto:tnvcore@gmail.com"
                className="inline-flex items-center gap-2 font-semibold text-[#172033] transition-colors hover:text-[#0E7490]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                tnvcore@gmail.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <span>{content.officeLabel}</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}