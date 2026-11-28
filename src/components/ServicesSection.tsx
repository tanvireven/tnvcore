'use client';

import React from 'react';
import Image from 'next/image';
import {
  Workflow,
  Stethoscope,
  Layers,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang, LocalizedService } from '@/config/translations';
import type { ContactFormValues } from '@/lib/validations/contact';

const serviceInquiryOptions: Record<
  LocalizedService['id'],
  ContactFormValues['service']
> = {
  'ai-workflow-automation': 'AI Workflow Automation',
  'healthcare-web-suite': 'General Discovery Inquiry',
  'custom-enterprise-saas': 'General Discovery Inquiry',
};

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'healthcare-web-suite':
      return <Stethoscope className="h-5 w-5 text-[#287E83]" aria-hidden="true" />;
    case 'custom-enterprise-saas':
      return <Layers className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
    default:
      return <Workflow className="h-5 w-5 text-[#536A8A]" aria-hidden="true" />;
  }
}

function ServiceCardImage({ id, lang }: { id: string; lang: Lang }) {
  let src: string;
  let alt: string;

  switch (id) {
    case 'healthcare-web-suite':
      src = '/images/clinic.jpg';
      alt =
        lang === 'bn'
          ? 'ক্লিনিকের ওয়ার্কস্টেশনে চিকিৎসক ও স্বাস্থ্যকর্মীরা'
          : 'A doctor and clinic staff working at a healthcare workstation';
      break;
    case 'custom-enterprise-saas':
      src = '/images/SaaS.jpg';
      alt =
        lang === 'bn'
          ? 'সফটওয়্যার টিম কোড ও হোয়াইটবোর্ড নিয়ে কাজ করছে'
          : 'A software team collaborating with code screens and a whiteboard';
      break;
    case 'ai-workflow-automation':
      src = '/images/kpi_dashboard.jpg';
      alt =
        lang === 'bn'
          ? 'একটি টিম বড় স্ক্রিনে ব্যবসায়িক ড্যাশবোর্ড পর্যালোচনা করছে'
          : 'A team reviewing a business dashboard on a large screen';
      break;
    default:
      return null;
  }

  return (
    <div className="relative aspect-[16/9] bg-[#EAF3F3]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 370px, (min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

function ServiceMiniVisual({ id, lang }: { id: string; lang: Lang }) {
  if (id === 'healthcare-web-suite') {
    return (
      <div className="mt-6 rounded-xl border border-[#E6E0D6] bg-[#F7F5F0] p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#344054]">
            {lang === 'bn' ? 'ক্লিনিক ও ল্যাব অটোমেশন' : 'Clinic & Lab Automation'}
          </span>
          <span className="rounded-full bg-[#0E7490]/10 px-2 py-0.5 text-[10px] font-semibold text-[#0E7490]">
            {lang === 'bn' ? 'অটো WhatsApp PDF' : 'Auto WhatsApp PDF'}
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[11px] text-[#687486]">
          <div className="flex justify-between rounded bg-white px-2.5 py-1">
            <span>
              {lang === 'bn' ? 'অনলাইন সিরিয়াল ও ডিজিটাল প্রেসক্রিপশন' : 'Online Serial & Digital Rx'}
            </span>
            <span className="text-[#0E7490]">
              {lang === 'bn' ? 'সক্রিয়' : 'Active'}
            </span>
          </div>
          <div className="flex justify-between rounded bg-white px-2.5 py-1">
            <span>
              {lang === 'bn' ? 'বিলিং, ডাক্তার কমিশন ও ফার্মেসি স্টক' : 'Billing, Commissions & Pharmacy'}
            </span>
            <span className="text-[#536A8A]">
              {lang === 'bn' ? 'রিয়েল-টাইম' : 'Real-Time'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'custom-enterprise-saas') {
    return (
      <div className="mt-6 rounded-xl border border-[#E6E0D6] bg-[#F7F5F0] p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#344054]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'এন্টারপ্রাইজ সিকিউরিটি ও আর্কিটেকচার' : 'Enterprise Security & Architecture'}
            </span>
          </span>
          <span className="text-[11px] text-[#536A8A]">Next.js · Python</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded bg-white p-1.5">
            <p className="text-[#718096]">{lang === 'bn' ? 'অ্যাক্সেস' : 'Access'}</p>
            <p className="font-bold text-[#172033]">RBAC</p>
          </div>
          <div className="rounded bg-white p-1.5">
            <p className="text-[#718096]">{lang === 'bn' ? 'এনক্রিপশন' : 'Encryption'}</p>
            <p className="font-bold text-[#0E7490]">AES-256</p>
          </div>
          <div className="rounded bg-white p-1.5">
            <p className="text-[#718096]">{lang === 'bn' ? 'ব্যাকআপ' : 'Backup'}</p>
            <p className="font-bold text-[#2563EB]">
              {lang === 'bn' ? 'দৈনিক ক্লাউড' : 'Daily Cloud'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Default: ai-workflow-automation
  return (
    <div className="mt-6 rounded-xl border border-[#E6E0D6] bg-[#F7F5F0] p-3.5">
      <div className="flex items-center justify-between text-[11px] text-[#687486]">
        <span>
          {lang === 'bn' ? '২৪/৭ বাংলা, ইংরেজি ও Banglish এআই' : '24/7 Multilingual AI + KPI Pipeline'}
        </span>
        <span className="text-[#0E7490]">
          {lang === 'bn' ? 'সচল পাইপলাইন' : 'Active Pipeline'}
        </span>
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <span className="rounded-md border border-[#E6E0D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#536A8A]">
          {lang === 'bn' ? 'ওয়েব / FB / WA' : 'Web / CRM'}
        </span>
        <span className="h-px flex-1 bg-[#AAB6C2]" />
        <span className="rounded-md bg-[#0E7490]/10 px-2.5 py-1 text-xs font-semibold text-[#0E7490]">
          {lang === 'bn' ? 'এআই এজেন্ট' : 'AI Agent'}
        </span>
        <span className="h-px flex-1 bg-[#AAB6C2]" />
        <span className="rounded-md border border-[#E6E0D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#536A8A]">
          {lang === 'bn' ? 'KPI ড্যাশবোর্ড' : 'KPI Dashboard'}
        </span>
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  onSelectService: (service: ContactFormValues['service']) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { lang, t } = useLanguage();

  const handleDiscuss = (serviceId: LocalizedService['id']) => {
    onSelectService(serviceInquiryOptions[serviceId]);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 relative overflow-hidden bg-[#F4F1EA] py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#0E7490] uppercase">
              {lang === 'bn' ? 'আমাদের প্রধান সেবাসমূহ' : 'Core capabilities'}
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight text-[#172033] sm:text-5xl">
              {lang === 'bn'
                ? 'আধুনিক এআই, হেলথকেয়ার এবং এন্টারপ্রাইজ সফটওয়্যার'
                : 'Built for real operational impact.'}
            </h2>
          </div>
          <p className="max-w-2xl border-l-2 border-[#0E7490]/30 pl-5 text-base leading-relaxed text-[#526174] sm:text-lg lg:col-span-5">
            {lang === 'bn'
              ? 'দেশীয় হাসপাতাল-ক্লিনিক, এফ-কমার্স ও এসএমই এবং আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য তিনটি বিশেষায়িত সলিউশন।'
              : 'Three focused engineering pillars combining AI workflow automation, healthcare web systems, and custom enterprise SaaS.'}
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {t.services.map((service, index) => (
            <RevealOnScroll key={service.id} delayMs={index * 80} className="h-full">
              <article className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white">
                <ServiceCardImage id={service.id} lang={lang} />
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E0D6] bg-[#FBF8F1]">
                      <ServiceIcon id={service.id} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold tracking-wide text-[#0E7490] uppercase">
                        {service.badge}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold leading-snug text-[#172033] sm:text-xl">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#526174]">
                    {service.description}
                  </p>

                  <ServiceMiniVisual id={service.id} lang={lang} />

                  <ul className="mt-5 grid grid-cols-1 gap-2.5">
                    {service.examples.map((example) => (
                      <li
                        key={example}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#40516A] sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]"
                          aria-hidden="true"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-[#E6E0D6] pt-5">
                    <button
                      type="button"
                      onClick={() => handleDiscuss(service.id)}
                      className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#0E7490] transition-colors hover:text-[#155E75] focus:outline-none focus-visible:underline"
                    >
                      <span>
                        {lang === 'bn'
                          ? 'এই সার্ভিস নিয়ে কথা বলুন'
                          : 'Discuss this solution'}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}