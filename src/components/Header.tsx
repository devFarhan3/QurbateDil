import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const { t } = useLanguage();
  const [nav, setNav] = useState(false);

  useEffect(() => {
    if (!nav) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNav(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nav]);

  const closeNav = () => setNav(false);

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a className="brand" href="#top" aria-label={t.brandAriaLabel}>
          <img className="brand-mark" src={ASSETS.markColor} alt="" width={59} height={46} />
          <img
            className="brand-word"
            src={ASSETS.wordColor}
            alt="Qurbat-e-Dil"
            width={141}
            height={26}
          />
        </a>
        <nav className="nav" aria-label={t.nav.ariaLabel}>
          <a className="cur" href="#top">
            {t.nav.home}
          </a>
          <a href="#family">{t.nav.about}</a>
          <a href="#how">{t.nav.howItWorks}</a>
          <a href="#membership">{t.nav.membership}</a>
          <a href="#stories">{t.nav.stories}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="hdr-r">
          <LanguageToggle />
          <a className="login" href="#login">
            {t.nav.login}
          </a>
          <a className="btn btn-primary btn-sm reg" href="#register">
            {t.nav.register}
          </a>
          <button
            type="button"
            className="burger"
            aria-label={t.nav.menuAriaLabel}
            aria-expanded={nav}
            onClick={() => setNav((prev) => !prev)}
          >
            {nav ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {nav && (
        <div className="mnav open">
          <div className="wrap" style={{ paddingBlock: '8px 24px' }}>
            <a className="l" href="#top" onClick={closeNav}>
              {t.nav.home}
            </a>
            <a className="l" href="#family" onClick={closeNav}>
              {t.nav.about}
            </a>
            <a className="l" href="#how" onClick={closeNav}>
              {t.nav.howItWorks}
            </a>
            <a className="l" href="#membership" onClick={closeNav}>
              {t.nav.membership}
            </a>
            <a className="l" href="#stories" onClick={closeNav}>
              {t.nav.stories}
            </a>
            <a className="l" href="#contact" onClick={closeNav}>
              {t.nav.contact}
            </a>
            <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
              <a
                className="btn btn-ghost"
                style={{ flex: '1 1 140px' }}
                href="#login"
                onClick={closeNav}
              >
                {t.nav.login}
              </a>
              <a
                className="btn btn-primary"
                style={{ flex: '1 1 140px' }}
                href="#register"
                onClick={closeNav}
              >
                {t.nav.register}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
