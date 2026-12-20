import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { ASSETS } from '../data';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const { t } = useLanguage();
  const { view, navigate, scrollToSection } = useNavigation();
  const { isAuthenticated, signOut } = useAuth();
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

  const handleSection = (id: string) => {
    closeNav();
    scrollToSection(id);
  };

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a
          className="brand"
          href="#top"
          aria-label={t.brandAriaLabel}
          onClick={(e) => {
            e.preventDefault();
            closeNav();
            navigate('home');
          }}
        >
          <img className="brand-mark" src={ASSETS.markColor} alt="" width={58} height={46} />
          <img
            className="brand-word"
            src={ASSETS.wordColor}
            alt="Qurbat-e-Dil"
            width={135}
            height={32}
          />
        </a>
        <nav className="nav" aria-label={t.nav.ariaLabel}>
          <a
            className={view === 'home' ? 'cur' : undefined}
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
          >
            {t.nav.home}
          </a>
          <a
            href="#family"
            onClick={(e) => {
              e.preventDefault();
              handleSection('family');
            }}
          >
            {t.nav.about}
          </a>
          <a
            href="#how"
            onClick={(e) => {
              e.preventDefault();
              handleSection('how');
            }}
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#membership"
            onClick={(e) => {
              e.preventDefault();
              handleSection('membership');
            }}
          >
            {t.nav.membership}
          </a>
          <a
            href="#stories"
            onClick={(e) => {
              e.preventDefault();
              handleSection('stories');
            }}
          >
            {t.nav.stories}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleSection('contact');
            }}
          >
            {t.nav.contact}
          </a>
        </nav>
        <div className="hdr-r">
          <LanguageToggle />
          {isAuthenticated ? (
            <>
              <button
                type="button"
                className="login"
                onClick={async () => {
                  closeNav();
                  await signOut();
                  navigate('home');
                }}
              >
                {t.nav.signOut}
              </button>
              <a
                className="btn btn-primary btn-sm reg"
                href="#/dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  closeNav();
                  navigate('dashboard');
                }}
              >
                {t.nav.dashboard}
              </a>
            </>
          ) : (
            <>
              <a
                className="login"
                href="#/login"
                onClick={(e) => {
                  e.preventDefault();
                  closeNav();
                  navigate('login');
                }}
              >
                {t.nav.login}
              </a>
              <a
                className="btn btn-primary btn-sm reg"
                href="#/signup"
                onClick={(e) => {
                  e.preventDefault();
                  closeNav();
                  navigate('signup');
                }}
              >
                {t.nav.register}
              </a>
            </>
          )}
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
            <a
              className="l"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                closeNav();
                navigate('home');
              }}
            >
              {t.nav.home}
            </a>
            <a
              className="l"
              href="#family"
              onClick={(e) => {
                e.preventDefault();
                handleSection('family');
              }}
            >
              {t.nav.about}
            </a>
            <a
              className="l"
              href="#how"
              onClick={(e) => {
                e.preventDefault();
                handleSection('how');
              }}
            >
              {t.nav.howItWorks}
            </a>
            <a
              className="l"
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                handleSection('membership');
              }}
            >
              {t.nav.membership}
            </a>
            <a
              className="l"
              href="#stories"
              onClick={(e) => {
                e.preventDefault();
                handleSection('stories');
              }}
            >
              {t.nav.stories}
            </a>
            <a
              className="l"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSection('contact');
              }}
            >
              {t.nav.contact}
            </a>
            <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ flex: '1 1 140px' }}
                    onClick={async () => {
                      closeNav();
                      await signOut();
                      navigate('home');
                    }}
                  >
                    {t.nav.signOut}
                  </button>
                  <a
                    className="btn btn-primary"
                    style={{ flex: '1 1 140px' }}
                    href="#/dashboard"
                    onClick={(e) => {
                      e.preventDefault();
                      closeNav();
                      navigate('dashboard');
                    }}
                  >
                    {t.nav.dashboard}
                  </a>
                </>
              ) : (
                <>
                  <a
                    className="btn btn-ghost"
                    style={{ flex: '1 1 140px' }}
                    href="#/login"
                    onClick={(e) => {
                      e.preventDefault();
                      closeNav();
                      navigate('login');
                    }}
                  >
                    {t.nav.login}
                  </a>
                  <a
                    className="btn btn-primary"
                    style={{ flex: '1 1 140px' }}
                    href="#/signup"
                    onClick={(e) => {
                      e.preventDefault();
                      closeNav();
                      navigate('signup');
                    }}
                  >
                    {t.nav.register}
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
