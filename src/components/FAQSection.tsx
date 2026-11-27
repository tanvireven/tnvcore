'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RevealOnScroll } from '@/components/ui/AnimatedBackgrounds';
import { useLanguage } from '@/components/LanguageProvider';
import type { Lang } from '@/config/translations';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqContent: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    items: FaqItem[];
  }
> = {
  en: {
    eyebrow: 'Clarity & Governance',
    headline: 'Frequently Asked Questions',
    items: [
      {
        id: 'target-clients',
        question: 'What types of businesses and organizations does TNVCore serve?',
        answer:
          'TNVCore serves two primary segments: international B2B companies (building custom AI workflows, CRM pipelines, and real-time financial KPI dashboards) and Bangladesh-based hospitals, clinics, diagnostic centers, F-commerce brands, and SMEs.',
      },
      {
        id: 'healthcare-security',
        question: 'How does the Healthcare Web Suite handle lab reports and patient data security?',
        answer:
          'Pathology lab reports are automatically dispatched as PDFs to patients’ WhatsApp and email upon generation. Patient records are protected with digital patient consent, Role-Based Access Control (RBAC), AES-256 and TLS 1.3 encryption, audit logging, daily encrypted cloud backups, and human medical oversight by registered doctors.',
      },
      {
        id: 'multilingual-ai',
        question: 'Can your AI customer support and sales agents understand Bangla, English, and Banglish?',
        answer:
          'Yes. Our 24/7 AI support and sales agents understand Bangla, English, and Banglish across Facebook pages, WhatsApp, and websites—answering customer inquiries, confirming orders, generating invoices, and sending courier tracking updates automatically.',
      },
      {
        id: 'existing-tools',
        question: 'Do we need to replace our existing spreadsheets, CRM, or software tools?',
        answer:
          'No. We integrate automation directly around your existing stack—connecting Microsoft Excel, Google Sheets, POS systems, CRMs, and webhooks into unified real-time KPI dashboards without disruptive platform migrations.',
      },
      {
        id: 'pricing-models',
        question: 'How is pricing structured for Bangladesh vs. International clients?',
        answer:
          'For Bangladesh businesses, packages start at Tk 5,000 setup + Tk 2,000/month (Starter AI) up to Tk 35,000 setup + Tk 9,500/month (Healthcare Web Suite including WhatsApp/SMS report bundle). For international B2B clients, custom automation projects are scoped at $1,125 one-time and ongoing managed retainers at $333/month.',
      },
      {
        id: 'uptime-backup',
        question: 'How do you ensure continuous uptime and reliable workflow delivery?',
        answer:
          'We operate a hybrid Local + Cloud AI architecture backed by multi-provider API failover, daily AES-256 encrypted backups, dual-band broadband with 4G/5G failover, and online UPS battery backup so client workflows remain dependable.',
      },
    ],
  },
  bn: {
    eyebrow: 'স্বচ্ছতা ও নিরাপত্তা নীতিমালা',
    headline: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
    items: [
      {
        id: 'target-clients',
        question: 'TNVCore কোন ধরনের প্রতিষ্ঠান ও ব্যবসার জন্য সফটওয়্যার ও অটোমেশন তৈরি করে?',
        answer:
          'আমরা মূলত দুটি খাতে কাজ করি: (১) আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য কাস্টম AI ওয়ার্কফ্লো, CRM পাইপলাইন ও রিয়েল-টাইম ফিন্যান্সিয়াল KPI ড্যাশবোর্ড এবং (২) বাংলাদেশের হাসপাতাল, প্রাইভেট ক্লিনিক, ডায়াগনস্টিক সেন্টার, এফ-কমার্স ও SME ব্যবসার জন্য পূর্ণাঙ্গ অটোমেশন ও ওয়েব সফটওয়্যার।',
      },
      {
        id: 'healthcare-security',
        question: 'হেলথকেয়ার ওয়েব স্যুটে ল্যাব রিপোর্ট ডেলিভারি এবং রোগীর তথ্যের নিরাপত্তা কীভাবে নিশ্চিত করা হয়?',
        answer:
          'প্যাথলজি টেস্টের রিপোর্ট তৈরি হওয়া মাত্রই রোগীর হোয়াটসঅ্যাপ ও ইমেইলে অটোমেটিক PDF আকারে পৌঁছে যায়। রোগীর তথ্যের নিরাপত্তায় ডিজিটাল সম্মতি (Patient Consent), রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC), AES-256 ও TLS 1.3 এনক্রিপশন, অডিট লগ, দৈনিক এনক্রিপ্টেড ব্যাকআপ এবং নিবন্ধিত চিকিৎসকের তত্ত্বাবধান নিশ্চিত করা হয়।',
      },
      {
        id: 'multilingual-ai',
        question: 'আপনাদের AI সেলস এজেন্ট কি বাংলা, ইংরেজি এবং Banglish ভাষায় কথা বলতে পারে?',
        answer:
          'হ্যাঁ। আমাদের ২৪/৭ এআই কাস্টমার সাপোর্ট ও সেলস এজেন্ট বাংলা, ইংরেজি এবং Banglish—তিন ভাষাতেই ফেসবুক পেজ, হোয়াটসঅ্যাপ ও ওয়েবসাইটে ক্রেতার প্রশ্নের উত্তর দিতে, অর্ডার কনফার্ম করতে, ইনভয়েস তৈরি ও কুরিয়ার ট্র্যাকিং মেসেজ পাঠাতে সক্ষম।',
      },
      {
        id: 'existing-tools',
        question: 'অটোমেশন চালু করতে কি আমাদের বর্তমান এক্সেল, গুগল শিট বা সফটওয়্যার বদলাতে হবে?',
        answer:
          'না। আপনার বর্তমান সফটওয়্যার বা কাজের পদ্ধতি বদলানোর প্রয়োজন নেই। আমরা সরাসরি আপনার বিদ্যমান Microsoft Excel, Google Sheets, POS বা CRM-এর সাথে অটোমেশন যুক্ত করে রিয়েল-টাইম বিক্রয় ও লাভ-ক্ষতির KPI ড্যাশবোর্ড তৈরি করে দিই।',
      },
      {
        id: 'pricing-models',
        question: 'দেশীয় এবং আন্তর্জাতিক ক্লায়েন্টদের জন্য প্যাকেজ ও মূল্য কাঠামো কেমন?',
        answer:
          'বাংলাদেশের ব্যবসার জন্য Starter AI প্যাকেজ ৳৫,০০০ সেটআপ + ৳২,০০০/মাস থেকে শুরু এবং ক্লিনিক ও ডায়াগনস্টিকের জন্য Healthcare Web Suite ৳৩৫,০০০ সেটআপ + ৳৯,৫০০/মাস (হোয়াটসঅ্যাপ/SMS রিপোর্ট বান্ডেলসহ)। আন্তর্জাতিক B2B ক্লায়েন্টদের জন্য কাস্টম প্রজেক্ট $1,125 (এককালীন) এবং মাসিক রিটেনার $333/মাস।',
      },
      {
        id: 'uptime-backup',
        question: 'সার্ভার ডাউনটাইম এড়াতে এবং ডেটা ব্যাকআপে কী ব্যবস্থা রাখা হয়েছে?',
        answer:
          'নিরবচ্ছিন্ন সেবার জন্য আমরা লোকাল ও ক্লাউড হাইব্রিড আর্কিটেকচার, দৈনিক AES-256 এনক্রিপ্টেড ক্লাউড ব্যাকআপ, মাল্টি-প্রোভাইডার AI ফেইলওভার, ডুয়াল ব্রডব্যান্ডের পাশাপাশি 4G/5G ব্যাকআপ এবং অনলাইন UPS ব্যাটারি ব্যাকআপ ব্যবহার করি।',
      },
    ],
  },
};

export function FAQSection() {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const currentFaq = faqContent[lang];

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative overflow-hidden bg-[#080B1A] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
            {currentFaq.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {currentFaq.headline}
          </h2>
        </RevealOnScroll>

        <div className="mt-12 space-y-3.5">
          {currentFaq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 60}>
                <div
                  className={`rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#8B5CF6]/60 bg-[#131136]/80 shadow-[0_0_30px_rgba(139,92,246,0.18)]'
                      : 'border-white/10 bg-white/3 hover:border-white/20'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => toggleItem(idx)}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left text-base font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                    >
                      <span
                        className={
                          isOpen ? 'animated-gradient-text' : 'text-white'
                        }
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 text-[#22D3EE]'
                            : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-slate-300">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}