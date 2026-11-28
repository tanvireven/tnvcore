'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';
import { translations, type Lang } from '@/config/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (typeof translations)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'tnvcore_lang';
const LANGUAGE_CHANGE_EVENT = 'tnvcore-language-change';

let currentLang: Lang = 'en';
let manualPreferenceRevision = 0;

function getStoredLang(): Lang | null {
  if (typeof window === 'undefined') return null;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'bn' ? saved : null;
  } catch {
    return null;
  }
}

function getLanguageSnapshot(): Lang {
  return getStoredLang() ?? currentLang;
}

function getServerLanguageSnapshot(): Lang {
  return 'en';
}

function subscribeToLanguageChanges(listener: () => void) {
  const notify = () => {
    document.documentElement.lang = getLanguageSnapshot();
    listener();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) notify();
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, notify);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, notify);
  };
}

function publishLanguage(next: Lang, persist: boolean) {
  currentLang = next;

  if (persist) {
    manualPreferenceRevision += 1;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Keep the in-memory preference when storage is unavailable.
    }
  }

  document.documentElement.lang = next;
  window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
}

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
  const lang = useSyncExternalStore(
    subscribeToLanguageChanges,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    const revisionAtStart = manualPreferenceRevision;
    if (getStoredLang()) {
      document.documentElement.lang = getLanguageSnapshot();
      return;
    }

    let cancelled = false;

    fetch('/api/geo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { defaultLang?: Lang | null } | null) => {
        if (cancelled || revisionAtStart !== manualPreferenceRevision) return;

        if (data?.defaultLang === 'bn' || data?.defaultLang === 'en') {
          publishLanguage(data.defaultLang, false);
          return;
        }

        publishLanguage(detectLocalLang(), false);
      })
      .catch(() => {
        if (cancelled || revisionAtStart !== manualPreferenceRevision) return;
        publishLanguage(detectLocalLang(), false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = (next: Lang) => {
    publishLanguage(next, true);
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