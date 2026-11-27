'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ArrowUpRight, Globe } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/components/LanguageProvider';

interface NavbarProps {
  onSelectService?: (serviceName: string) => void;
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
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border border-white/15 bg-[#080B1A]/85 shadow-[0_12px_40px_rgba(8,11,26,0.75)] backdrop-blur-xl'
            : 'border border-white/10 bg-[#080B1A]/45 backdrop-blur-md'
        }`}
      >
        {/* Brand Wordmark with Animated Gradient Core */}
        <a
          href="/#"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          aria-label="TNVCore Home"
        >
          <span
            aria-hidden="true"
            className="animated-gradient-btn relative flex h-9 w-9 items-center justify-center rounded-xl p-px shadow-[0_0_20px_rgba(139,92,246,0.45)]"
          >
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#080B1A]">
              <svg
                className="h-4 w-4 text-[#22D3EE] transition-transform duration-300 group-hover:rotate-12"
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
          <span className="text-lg font-extrabold tracking-tight text-white">
            TNV<span className="animated-gradient-text">Core</span>
          </span>
        </a>

        {/* Desktop Navigation Links with Animated Gradient Underline */}
        <nav aria-label="Primary Navigation" className="hidden md:flex md:items-center md:gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="group relative py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-linear-to-r from-[#22D3EE] via-[#8B5CF6] to-[#EC4899] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Desktop Language Switcher + Gradient CTA */}
        <div className="hidden md:flex md:items-center md:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language between English and Bangla"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <Globe className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrimaryCTA}
            className="animated-gradient-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(34,211,238,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <Globe className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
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
          className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/15 bg-[#080B1A]/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden"
        >
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-white/10 pt-4">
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