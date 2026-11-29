'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';
import { LANGUAGE_COOKIE, translations, type Lang } from '@/config/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (typeof translations)[Lang];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = LANGUAGE_COOKIE;
const LANGUAGE_CHANGE_EVENT = 'tnvcore-language-change';

let currentLang: Lang | null = null;

function getStoredLang(): Lang | null {
  if (typeof window === 'undefined') return null;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'bn' ? saved : null;
  } catch {
    return null;
  }
}

function getLanguageSnapshot(initialLang: Lang): Lang {
  return getStoredLang() ?? currentLang ?? initialLang;
}

function subscribeToLanguageChanges(listener: () => void, initialLang: Lang) {
  const notify = () => {
    document.documentElement.lang = getLanguageSnapshot(initialLang);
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
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Keep the in-memory preference when storage is unavailable.
    }
    document.cookie = `${LANGUAGE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  document.documentElement.lang = next;
  window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
}

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang: Lang;
}) {
  const lang = useSyncExternalStore(
    (listener) => subscribeToLanguageChanges(listener, initialLang),
    () => getLanguageSnapshot(initialLang),
    () => initialLang
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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