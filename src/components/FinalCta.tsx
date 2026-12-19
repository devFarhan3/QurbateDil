import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';

export function FinalCta() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="register"
      className="cta sect"
      style={{ paddingBlock: 136 }}
      aria-labelledby="cta-h"
    >
      <img
        src={ASSETS.markIvory}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          insetInlineEnd: -40,
          top: '50%',
          width: 'min(620px, 56vw)',
          height: 'auto',
          transform: 'translateY(-50%)',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      />
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="rv" style={{ maxWidth: 800 }}>
          <p className="eyebrow on-dark">{t.finalCta.eyebrow}</p>
          <h2
            id="cta-h"
            className="hd h1"
            style={{
              marginTop: 32,
              color: 'var(--ivory)',
              fontSize: lang === 'ur' ? 'clamp(32px, 4.2vw, 58px)' : 'clamp(40px, 5.2vw, 78px)',
            }}
          >
            {t.finalCta.headingBefore}
            <em style={{ color: 'var(--copper-lt)' }}>{t.finalCta.headingEm}</em>
            {t.finalCta.headingAfter}
          </h2>
          <p
            style={{
              margin: '32px 0 0',
              maxWidth: 520,
              fontSize: 18,
              lineHeight: lang === 'ur' ? 2.1 : 1.7,
              color: 'rgba(245,240,230,.85)',
            }}
          >
            {t.finalCta.lead}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 48 }}>
            <a className="btn btn-ivory" href="#register">
              {t.finalCta.primaryCta}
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
            <a className="btn btn-line-light" href="#how">
              {t.finalCta.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
