'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/components/LanguageProvider';

export function Footer() {
  const { lang, t } = useLanguage();

  const navItems = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.workflows, href: '#workflows' },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.nav.contact, href: '#contact' },
    { label: lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About & Security', href: '#governance' },
  ];

  return (
    <footer className="border-t border-[#DDE2E4] bg-[#1F2A44] py-14 text-[#DDE3F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand, Office & Contact */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287E83]"
            >
              <Image
                src="/images/tnvcore-icon.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 object-contain"
              />
              TNV<span className="text-[#67E8F9]">Core</span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              {lang === 'bn'
                ? 'দেশীয় হাসপাতাল-ক্লিনিক, SME এবং আন্তর্জাতিক B2B প্রতিষ্ঠানের জন্য AI ওয়ার্কফ্লো অটোমেশন, হেলথকেয়ার ওয়েব স্যুট এবং রিয়েল-টাইম KPI ড্যাশবোর্ড।'
                : 'AI workflow automation, Healthcare Web Suites, and real-time KPI dashboards built for Bangladesh enterprises and global B2B teams.'}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-slate-400">
              <p>
                <span className="font-semibold text-slate-200">
                  {lang === 'bn' ? 'ইমেইল: ' : 'Contact: '}
                </span>
                <a
                  href={`mailto:${siteConfig.integrations.contactEmail}`}
                  className="text-[#5EEAD4] hover:underline"
                >
                  {siteConfig.integrations.contactEmail}
                </a>
              </p>
              <p>
                <span className="font-semibold text-slate-200">
                  {lang === 'bn' ? 'অফিস: ' : 'Office: '}
                </span>
                <span>
                  {lang === 'bn'
                    ? 'চৌডালা, গোমস্তাপুর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ'
                    : 'Chowdala, Gomastapur, Chapainawabganj, Bangladesh'}
                </span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              {lang === 'bn' ? 'নেভিগেশন' : 'Navigation'}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="transition-colors hover:text-[#287E83]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              {lang === 'bn' ? 'আইনি নীতিমালা' : 'Legal & Policies'}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#287E83]"
                >
                  {lang === 'bn' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="transition-colors hover:text-[#287E83]"
                >
                  {lang === 'bn' ? 'টার্মস অব সার্ভিস' : 'Terms of Service'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>
            {lang === 'bn'
              ? '© TNVCore। সর্বস্বত্ব সংরক্ষিত।'
              : '© TNVCore. All rights reserved.'}
          </p>
          <p className="text-[11px] text-slate-400">
            {lang === 'bn'
              ? 'AI অটোমেশন · হেলথকেয়ার ওয়েব · RBAC ও AES-256 সুরক্ষিত'
              : 'AI Automation · Healthcare Web · RBAC & AES-256 Secured'}
          </p>
        </div>
      </div>
    </footer>
  );
}