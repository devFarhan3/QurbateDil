import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

export function Matchmaking() {
  const { t } = useLanguage();
  const { navigate } = useNavigation();
  const [sel, setSel] = useState(0);
  const profiles = t.matchmaking.profiles;
  const cur = profiles[sel] || profiles[0];

  const getLevelLabel = (n: number) =>
    n >= 85
      ? t.matchmaking.levels.strong
      : n >= 65
        ? t.matchmaking.levels.good
        : t.matchmaking.levels.partial;

  return (
    <section
      id="matchmaking"
      className="sect"
      style={{
        background: '#fff',
        paddingBlock: 104,
      }}
      aria-labelledby="mm-h"
    >
      <div className="wrap mm-grid">
        <div className="rv">
          <p className="eyebrow">{t.matchmaking.eyebrow}</p>
          <h2 id="mm-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.matchmaking.headingBefore}
            <em>{t.matchmaking.headingEm}</em>
            {t.matchmaking.headingAfter}
          </h2>
          <p className="lead" style={{ marginTop: 24, maxWidth: 440 }}>
            {t.matchmaking.lead}
          </p>
          <div style={{ marginTop: 40 }}>
            <a
              className="btn btn-primary"
              href="#/signup"
              onClick={(e) => {
                e.preventDefault();
                navigate('signup');
              }}
            >
              {t.matchmaking.cta}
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
          </div>
        </div>

        <div className="phones rv" role="group" aria-label={t.matchmaking.previewAriaLabel}>
          <div className="phone back">
            <div
              className="ltr-num"
              style={{ font: '500 24px/1.1 var(--serif)', color: 'var(--teal)' }}
            >
              {cur.ref}
            </div>
            <div
              className="ur-inline-text"
              style={{
                margin: '6px 0 20px',
                font: '600 10px/1 var(--sans)',
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                color: 'var(--copper-ink)',
              }}
            >
              {t.matchmaking.compatibilityLabel}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {t.matchmaking.breakdownLabels.map((label, i) => (
                <div key={label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12.5,
                      marginBottom: 7,
                    }}
                  >
                    <span>{label}</span>
                    <b style={{ color: 'var(--sage-ink)' }}>{getLevelLabel(cur.c[i])}</b>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${cur.c[i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 22,
                paddingTop: 14,
                borderTop: '1px solid var(--line)',
                fontSize: 11.5,
                lineHeight: 1.5,
                color: 'var(--mute-ink)',
              }}
            >
              {t.matchmaking.privacyNote}
            </div>
          </div>

          <div className="phone front">
            <div
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span
                className="ur-serif"
                style={{ font: '500 24px/1.1 var(--serif)', color: 'var(--teal)' }}
              >
                {t.matchmaking.previewTitle}
              </span>
              <span className="pill">{t.matchmaking.samplePill}</span>
            </div>
            <div style={{ margin: '6px 0 16px', fontSize: 12, color: 'var(--mute-ink)' }}>
              {t.matchmaking.previewSub}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {profiles.map((p, i) => {
                const selected = sel === i;
                return (
                  <button
                    key={p.ref}
                    type="button"
                    className={`pc${selected ? ' sel' : ''}`}
                    aria-pressed={selected}
                    onClick={() => setSel(i)}
                  >
                    <span className="ph" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="5" y="11" width="14" height="9" rx="1.5" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <b
                        className="ltr-num"
                        style={{
                          display: 'block',
                          font: '700 12px/1.2 var(--sans)',
                          letterSpacing: '.06em',
                          color: 'var(--teal)',
                        }}
                      >
                        {p.ref}
                      </b>
                      <span style={{ display: 'block', marginTop: 4, fontSize: 12 }}>
                        <span className="ltr-iso">{p.age}</span> · {p.city}
                      </span>
                      <span style={{ display: 'block', fontSize: 11.5, color: 'var(--mute-ink)' }}>
                        {p.edu} · {p.job}
                      </span>
                    </span>
                    <span
                      className="ltr-num tabular-nums"
                      style={{ font: '500 26px/1 var(--serif)', color: 'var(--teal)' }}
                    >
                      {p.match}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              style={{
                marginTop: 14,
                fontSize: 11,
                lineHeight: 1.5,
                color: 'var(--mute-ink)',
                textAlign: 'center',
              }}
            >
              {t.matchmaking.preferenceFootnote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
