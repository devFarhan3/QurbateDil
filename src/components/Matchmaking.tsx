import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function Matchmaking() {
  const { t } = useLanguage();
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
        borderBlock: '1px solid var(--line)',
        paddingBlock: 128,
      }}
      aria-labelledby="mm-h"
    >
      <div className="wrap mm-grid">
        <div className="rv">
          <p className="eyebrow">{t.matchmaking.eyebrow}</p>
          <h2 id="mm-h" className="hd h2" style={{ marginTop: 28 }}>
            {t.matchmaking.headingBefore}
            <em>{t.matchmaking.headingEm}</em>
            {t.matchmaking.headingAfter}
          </h2>
          <p className="lead" style={{ marginTop: 28, maxWidth: 440 }}>
            {t.matchmaking.lead}
          </p>
          <p
            style={{
              margin: '22px 0 0',
              maxWidth: 440,
              fontSize: 14,
              lineHeight: 1.7,
              color: 'var(--mute-ink)',
              paddingInlineStart: 18,
              borderInlineStart: '1px solid var(--copper)',
            }}
          >
            {t.matchmaking.note}
          </p>
          <div style={{ marginTop: 44 }}>
            <a className="btn btn-primary" href="#matchmaking">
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

        <div className="app rv" role="group" aria-label={t.matchmaking.previewAriaLabel}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div
                className="ur-serif"
                style={{ font: '500 26px/1.1 var(--serif)', color: 'var(--teal)' }}
              >
                {t.matchmaking.previewTitle}
              </div>
              <div style={{ fontSize: 13, color: 'var(--mute-ink)', marginTop: 6 }}>
                {t.matchmaking.previewSub}
              </div>
            </div>
            <span className="pill">{t.matchmaking.samplePill}</span>
          </div>
          <div className="app-cols">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {profiles.map((p, i) => {
                const selected = sel === i;
                return (
                  <button
                    key={p.ref}
                    type="button"
                    className="pcard"
                    aria-pressed={selected}
                    onClick={() => setSel(i)}
                    style={{ borderColor: selected ? '#073B40' : '#E6E0D5' }}
                  >
                    <span className="ph" aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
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
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 0 }}>
                      <span
                        className="ltr-num"
                        style={{
                          font: '700 13px/1.2 var(--sans)',
                          letterSpacing: '.06em',
                          color: 'var(--teal)',
                        }}
                      >
                        {p.ref}
                      </span>
                      <span style={{ fontSize: 13, color: 'var(--ink)' }}>
                        <span className="ltr-iso">{p.age}</span> · {p.city}
                      </span>
                      <span style={{ fontSize: 12.5, lineHeight: 1.4, color: 'var(--mute-ink)' }}>
                        {p.edu} · {p.job}
                      </span>
                    </span>
                    <span style={{ textAlign: 'end' }}>
                      <span
                        className="ltr-num"
                        style={{
                          display: 'block',
                          font: '500 30px/1 var(--serif)',
                          color: 'var(--teal)',
                        }}
                      >
                        {p.match}
                      </span>
                      <span
                        className="ur-inline-text"
                        style={{
                          display: 'block',
                          marginTop: 4,
                          font: '600 9.5px/1.2 var(--sans)',
                          letterSpacing: '.1em',
                          textTransform: 'uppercase',
                          color: 'var(--mute-ink)',
                        }}
                      >
                        {t.matchmaking.preferenceMatchLine1}
                        <br />
                        {t.matchmaking.preferenceMatchLine2}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div>
                <div
                  className="ur-inline-text"
                  style={{
                    font: '600 10.5px/1 var(--sans)',
                    letterSpacing: '.14em',
                    textTransform: 'uppercase',
                    color: 'var(--copper-ink)',
                  }}
                >
                  {t.matchmaking.breakdownTitle}
                </div>
                <div
                  className="ltr-num"
                  style={{
                    marginTop: 10,
                    font: '500 22px/1.15 var(--serif)',
                    color: 'var(--teal)',
                  }}
                >
                  {cur.ref}
                </div>
              </div>
              {t.matchmaking.breakdownLabels.map((label, i) => (
                <div key={label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      fontSize: 13,
                      marginBottom: 8,
                    }}
                  >
                    <span>{label}</span>
                    <span style={{ fontWeight: 600, color: 'var(--sage-ink)' }}>
                      {getLevelLabel(cur.c[i])}
                    </span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${cur.c[i]}%` }} />
                  </div>
                </div>
              ))}
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  paddingTop: 16,
                  borderTop: '1px solid var(--line)',
                  fontSize: 12,
                  lineHeight: 1.55,
                  color: 'var(--mute-ink)',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: 'none', marginTop: 4, color: 'var(--sage-ink)' }}
                >
                  <rect x="5" y="11" width="14" height="9" rx="1.5" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                {t.matchmaking.privacyNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
