import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function Privacy() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);

  return (
    <section id="privacy" className="priv sect" style={{ paddingBlock: 104 }} aria-labelledby="pv-h">
      <svg className="priv-pat" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="geo2" width="96" height="96" patternUnits="userSpaceOnUse">
            <path d="M48 0L96 48L48 96L0 48Z" fill="none" stroke="#F5F0E6" strokeWidth="1" />
            <path d="M48 24L72 48L48 72L24 48Z" fill="none" stroke="#F5F0E6" strokeWidth="1" />
            <circle cx="48" cy="48" r="3" fill="#F5F0E6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo2)" />
      </svg>
      <div className="wrap mm-grid" style={{ position: 'relative', gap: 80 }}>
        <div className="rv">
          <p className="eyebrow on-dark">{t.privacy.eyebrow}</p>
          <h2 id="pv-h" className="hd h2" style={{ marginTop: 26, color: 'var(--ivory)' }}>
            {t.privacy.headingBefore}
            <em style={{ color: 'var(--copper-lt)' }}>{t.privacy.headingEm}</em>
            {t.privacy.headingAfter}
          </h2>
          <p
            style={{
              margin: '24px 0 0',
              maxWidth: 440,
              fontSize: 17,
              lineHeight: 1.75,
              color: 'rgba(245,240,230,.82)',
            }}
          >
            {t.privacy.lead}
          </p>
        </div>

        <div
          className="rv"
          role="radiogroup"
          aria-label={t.privacy.groupAriaLabel}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {t.privacy.options.map((option, i) => {
            const on = selected === i;
            return (
              <button
                key={option.title}
                type="button"
                role="radio"
                className="opt"
                aria-checked={on}
                onClick={() => setSelected(i)}
                style={{
                  borderColor: on ? '#C48750' : 'transparent',
                  background: on ? '#FFFFFF' : 'rgba(255,255,255,.92)',
                }}
              >
                <span
                  className="rad"
                  style={{ borderColor: on ? '#073B40' : '#D6CEBE' }}
                >
                  <i style={{ background: on ? '#073B40' : 'transparent' }} />
                </span>
                <span>
                  <b>{option.title}</b>
                  <span
                    style={{
                      display: 'block',
                      marginTop: 4,
                      fontSize: 14,
                      lineHeight: 1.55,
                      color: 'var(--mute-ink)',
                    }}
                  >
                    {option.desc}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
