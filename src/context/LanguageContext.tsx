import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { EN_CONTENT } from '../content/en';
import { UR_CONTENT } from '../content/ur';
import type { Lang, SiteContent } from '../content/types';

interface LanguageContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Lang) => void;
  t: SiteContent;
}

const STORAGE_KEY = 'qde-lang';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ur' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'en';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';
  const t = lang === 'ur' ? UR_CONTENT : EN_CONTENT;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang, dir, t.metaTitle]);

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang: setLangState, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
