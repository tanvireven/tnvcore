'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations, type Lang } from '@/config/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (typeof translations)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'tnvcore_lang';

function detectLocalLang(): Lang {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const browserLang = navigator.language?.toLowerCase() || '';
    return tz === 'Asia/Dhaka' || browserLang.startsWith('bn') ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    // 1. Respect manual user preference if previously selected
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'bn') {
        setLangState(saved);
        document.documentElement.lang = saved;
        return;
      }
    } catch {
      // Ignore storage errors in restricted/private browsing modes
    }

    // 2. Detect country via Vercel geo header (/api/geo)
    let cancelled = false;

    fetch('/api/geo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { defaultLang?: Lang | null } | null) => {
        if (cancelled) return;

        if (data?.defaultLang === 'bn' || data?.defaultLang === 'en') {
          setLangState(data.defaultLang);
          document.documentElement.lang = data.defaultLang;
          return;
        }

        // 3. Localhost fallback: detect Bangladesh timezone or Bangla browser language
        const detected = detectLocalLang();
        setLangState(detected);
        document.documentElement.lang = detected;
      })
      .catch(() => {
        if (cancelled) return;
        const detected = detectLocalLang();
        setLangState(detected);
        document.documentElement.lang = detected;
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'bn' : 'en');
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: translations[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}