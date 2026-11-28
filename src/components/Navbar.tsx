'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles, ArrowUpRight, Globe } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/components/LanguageProvider';
import type { ContactFormValues } from '@/lib/validations/contact';

interface NavbarProps {
  onSelectService?: (serviceName: ContactFormValues['service']) => void;
}

export function Navbar({ onSelectService }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.workflows, href: '#workflows' },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.nav.contact, href: '#contact' },
    { label: lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About & Security', href: '#governance' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handlePrimaryCTA = () => {
    setMobileMenuOpen(false);
    if (siteConfig.integrations.bookingUrl) {
      window.open(siteConfig.integrations.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onSelectService?.('General Discovery Inquiry');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FBF8F1]/90 px-3 pt-2 backdrop-blur-md sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-[#E6E0D6] bg-white/90 px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'shadow-[0_10px_30px_rgba(47,54,64,0.08)]'
            : 'shadow-[0_2px_12px_rgba(47,54,64,0.03)]'
        }`}
      >
        {/* Brand Wordmark with Animated Gradient Core */}
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          aria-label="TNVCore Home"
        >
          <span
            aria-hidden="true"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0E7490]"
          >
            <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-white/30">
              <svg
                className="h-4 w-4 text-white transition-transform duration-300 group-hover:rotate-12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="6" height="6" rx="1.5" />
                <rect x="15" y="3" width="6" height="6" rx="1.5" />
                <rect x="9" y="15" width="6" height="6" rx="1.5" />
                <path d="M9 6h6" />
                <path d="M6 9v3a3 3 0 0 0 3 3" />
                <path d="M18 9v3a3 3 0 0 1-3 3" />
              </svg>
            </span>
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#1F2A44]">
            TNV<span className="text-[#0E7490]">Core</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex md:items-center md:gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="py-2 text-sm font-medium text-[#465264] transition-colors hover:text-[#0E7490] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Language Switcher + Gradient CTA */}
        <div className="hidden md:flex md:items-center md:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language between English and Bangla"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#1F2A44]/70 transition-colors hover:text-[#0E7490] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrimaryCTA}
            className="inline-flex items-center gap-2 rounded-full bg-[#0E7490] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#155E75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.cta}</span>
            {siteConfig.integrations.bookingUrl && (
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Controls: Language Toggle + Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language between English and Bangla"
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold text-[#1F2A44] hover:text-[#0E7490]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-full border border-[#DDE2E4] bg-white p-2 text-[#1F2A44] hover:border-[#0E7490] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile Navigation"
          className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#E6E0D6] bg-white p-5 shadow-[0_16px_40px_rgba(47,54,64,0.12)] md:hidden"
        >
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#1F2A44]/80 transition-colors hover:bg-[#F6F9FC] hover:text-[#0E7490] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-[#DDE2E4] pt-4">
            <button
              type="button"
              onClick={handlePrimaryCTA}
              className="animated-gradient-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.cta}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}