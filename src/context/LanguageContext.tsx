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

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';
  const t = lang === 'ur' ? UR_CONTENT : EN_CONTENT;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    const fullTitle =
      lang === 'ur'
        ? 'قربتِ دل – پاکستان کا پریمیئم میچ میکنگ پلیٹ فارم'
        : 'Qurbat-e-Dil – Premium Pakistani Matchmaking Platform';
    const metaDesc =
      lang === 'ur'
        ? 'قربتِ دل پاکستان میں افراد اور خاندانوں کو رازداری، اعتماد اور تصدیق شدہ پروفائلز کے ساتھ انگریزی اور اردو میں جوڑتا ہے۔ آج ہی اپنا پروفائل بنائیں۔'
        : 'Qurbat-e-Dil connects individuals and families across Pakistan through privacy-first, verified matchmaking in English and Urdu. Create your profile today.';
    const currentUrl = window.location.origin + window.location.pathname;

    document.title = fullTitle;
    setMetaContent('meta[name="description"]', metaDesc);
    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', metaDesc);
    setMetaContent('meta[property="og:url"]', currentUrl);
    setMetaContent('meta[property="og:locale"]', lang === 'ur' ? 'ur_PK' : 'en_PK');
    setMetaContent('meta[property="og:locale:alternate"]', lang === 'ur' ? 'en_PK' : 'ur_PK');
    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', metaDesc);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', currentUrl);

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang, dir]);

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
