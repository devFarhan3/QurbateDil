import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';
import { LanguageToggle } from './LanguageToggle';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#top" aria-label={t.brandAriaLabel} style={{ display: 'inline-block' }}>
              <img
                src={ASSETS.lockupColor}
                alt={t.footer.logoAlt}
                width={132}
                height={145}
                style={{ width: 132, height: 'auto' }}
              />
            </a>
            <p
              style={{
                margin: '24px 0 0',
                maxWidth: 340,
                fontSize: 14.5,
                lineHeight: 1.75,
                color: 'var(--mute-ink)',
              }}
            >
              {t.footer.tagline}
            </p>
            <div className="soc">
              <a href="#" aria-label={t.footer.socialLabels.instagram}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label={t.footer.socialLabels.facebook}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 8h2.5V4.5H14c-2.4 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V9c0-.6.4-1 1-1z" />
                </svg>
              </a>
              <a href="#" aria-label={t.footer.socialLabels.linkedin}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
                  <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4 1-2.3 2.2-2.3 1.3 0 2.1.9 2.1 2.3V16M11.5 10.5V16" />
                </svg>
              </a>
              <a href="#" aria-label={t.footer.socialLabels.youtube}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="M10.5 9.5l4 2.5-4 2.5z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4>{t.footer.quickLinksTitle}</h4>
            <ul>
              <li>
                <a href="#top">{t.nav.home}</a>
              </li>
              <li>
                <a href="#family">{t.nav.about}</a>
              </li>
              <li>
                <a href="#how">{t.nav.howItWorks}</a>
              </li>
              <li>
                <a href="#membership">{t.nav.membership}</a>
              </li>
              <li>
                <a href="#stories">{t.nav.stories}</a>
              </li>
              <li>
                <a href="#contact">{t.nav.contact}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.accountTitle}</h4>
            <ul>
              <li>
                <a href="#login">{t.footer.accountLinks.login}</a>
              </li>
              <li>
                <a href="#register">{t.footer.accountLinks.register}</a>
              </li>
              <li>
                <a href="#register">{t.footer.accountLinks.individualReg}</a>
              </li>
              <li>
                <a href="#register">{t.footer.accountLinks.familyReg}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.supportTitle}</h4>
            <ul>
              <li>
                <a href="#faq">{t.footer.supportLinks.faqs}</a>
              </li>
              <li>
                <a href="#privacy">{t.footer.supportLinks.privacyPolicy}</a>
              </li>
              <li>
                <a href="#top">{t.footer.supportLinks.terms}</a>
              </li>
              <li>
                <a href="#contact">{t.footer.supportLinks.contactSupport}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <span>
            {t.footer.copyright}{' '}
            <span className="ltr-iso" style={{ fontFamily: 'var(--sans)' }}>
              {t.footer.poweredByLabel}{' '}
              <a
                href="https://www.algosoltech.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--teal)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--copper)',
                }}
              >
                ALGOSOLTECH
              </a>
            </span>
          </span>
          <LanguageToggle />
        </div>
      </div>
    </footer>
  );
}
