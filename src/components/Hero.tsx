import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { ASSETS } from '../data';
import { PhotoSlot } from './PhotoSlot';

export function Hero() {
  const { t } = useLanguage();
  const { navigate, scrollToSection } = useNavigation();

  return (
    <section className="hero" style={{ paddingBlock: '56px 88px' }} aria-labelledby="hero-h">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow in1">{t.hero.eyebrow}</p>
          <h1 id="hero-h" className="hd h1 in2" style={{ marginTop: 28 }}>
            {t.hero.headingBefore}
            <em>{t.hero.headingEm}</em>
            {t.hero.headingAfter}
          </h1>
          <p className="lead in3" style={{ marginTop: 28, maxWidth: 480 }}>
            {t.hero.lead}
          </p>
          <div
            className="in3"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 40 }}
          >
            <a
              className="btn btn-primary"
              href="#/signup"
              onClick={(e) => {
                e.preventDefault();
                navigate('signup');
              }}
            >
              {t.hero.primaryCta}
              <svg
                className="arr"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </a>
            <a
              className="btn btn-ghost"
              href="#how"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how');
              }}
            >
              {t.hero.secondaryCta}
            </a>
          </div>
          <div className="trust3 in4">
            <div>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="9" rx="1.5" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              {t.hero.trust[0]}
            </div>
            <div>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="8" r="3" />
                <circle cx="17" cy="9.5" r="2.2" />
                <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                <path d="M15.8 14.3c2.5.3 4.2 2.3 4.2 5" />
              </svg>
              {t.hero.trust[1]}
            </div>
            <div>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              {t.hero.trust[2]}
            </div>
          </div>
        </div>

        <div className="arch in2">
          <div className="arch-line" aria-hidden="true" />
          <div className="reveal-img" style={{ position: 'relative', zIndex: 1 }}>
            <PhotoSlot
              src={ASSETS.familyTeaHero}
              alt={t.hero.photoAlt}
              aspect="4 / 5"
              radius="999px 999px 0 0"
              position="50% 35%"
              padding="0"
            />
          </div>
          <div className="arch-card in4">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--copper)',
                }}
              />
              <span
                className="ur-inline-text"
                style={{
                  font: '600 11px/1 var(--sans)',
                  letterSpacing: '.16em',
                  textTransform: 'uppercase',
                  color: 'var(--copper-ink)',
                }}
              >
                {t.hero.cardEyebrow}
              </span>
            </div>
            <p
              className="ur-card-copy"
              style={{
                margin: 0,
                font: '500 21px/1.25 var(--serif)',
                color: 'var(--teal)',
              }}
            >
              {t.hero.cardText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
