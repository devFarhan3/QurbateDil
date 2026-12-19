import { useLanguage } from '../context/LanguageContext';

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang" role="group" aria-label={t.nav.langGroupAriaLabel} dir="ltr">
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        EN
      </button>
      <button
        type="button"
        className="ur"
        lang="ur"
        aria-pressed={lang === 'ur'}
        aria-label="Urdu"
        onClick={() => setLang('ur')}
      >
        اردو
      </button>
    </div>
  );
}
