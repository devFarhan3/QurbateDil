import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function Privacy() {
  const { t } = useLanguage();
  const [sw, setSw] = useState<boolean[]>([true, true, false]);
  const [consentDecision, setConsentDecision] = useState<'none' | 'approved' | 'declined'>('none');

  const toggleSwitch = (index: number) => {
    setSw((prev) => {
      const next = prev.slice();
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <section
      id="privacy"
      className="priv sect"
      style={{ paddingBlock: 136 }}
      aria-labelledby="pv-h"
    >
      <svg
        className="priv-pat"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id="geo" width="96" height="96" patternUnits="userSpaceOnUse">
            <path d="M48 0L96 48L48 96L0 48Z" fill="none" stroke="#F5F0E6" strokeWidth="1" />
            <path d="M48 24L72 48L48 72L24 48Z" fill="none" stroke="#F5F0E6" strokeWidth="1" />
            <circle cx="48" cy="48" r="3" fill="#F5F0E6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo)" />
      </svg>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="rv" style={{ maxWidth: 760 }}>
          <p className="eyebrow on-dark">{t.privacy.eyebrow}</p>
          <h2 id="pv-h" className="hd h2" style={{ marginTop: 28, color: 'var(--ivory)' }}>
            {t.privacy.headingBefore}
            <em style={{ color: 'var(--copper-lt)' }}>{t.privacy.headingEm}</em>
            {t.privacy.headingAfter}
          </h2>
          <p
            style={{
              margin: '28px 0 0',
              maxWidth: 600,
              fontSize: 17,
              lineHeight: 1.75,
              color: 'rgba(245,240,230,.82)',
            }}
          >
            {t.privacy.lead}
          </p>
        </div>
        <div className="priv-grid">
          <div className="rv">
            <div className="pf">
              <span className="ic">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
                  <circle cx="12" cy="12" r="2.8" />
                </svg>
              </span>
              <div>
                <h3>{t.privacy.features[0].title}</h3>
                <p>{t.privacy.features[0].desc}</p>
              </div>
            </div>
            <div className="pf">
              <span className="ic">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="9" rx="1.5" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
              <div>
                <h3>{t.privacy.features[1].title}</h3>
                <p>{t.privacy.features[1].desc}</p>
              </div>
            </div>
            <div className="pf">
              <span className="ic">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l2.7 2.7L16 9.5" />
                </svg>
              </span>
              <div>
                <h3>{t.privacy.features[2].title}</h3>
                <p>{t.privacy.features[2].desc}</p>
              </div>
            </div>
          </div>

          <div className="dash rv" role="group" aria-label={t.privacy.dashAriaLabel}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                padding: '22px 26px',
              }}
            >
              <span
                className="ur-serif"
                style={{ font: '500 26px/1 var(--serif)', color: 'var(--teal)' }}
              >
                {t.privacy.dashTitle}
              </span>
              <span className="pill">{t.privacy.samplePill}</span>
            </div>
            {t.privacy.switches.map(([label, desc], i) => {
              const on = !!sw[i];
              const id = `sw-l${i}`;
              return (
                <div className="sw-row" key={id}>
                  <div>
                    <div
                      id={id}
                      className="ur-inline-text"
                      style={{
                        font: '600 14.5px/1.3 var(--sans)',
                        color: 'var(--teal)',
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontSize: 13,
                        lineHeight: 1.5,
                        color: 'var(--mute-ink)',
                      }}
                    >
                      {desc}
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    className="sw"
                    aria-checked={on}
                    aria-labelledby={id}
                    onClick={() => toggleSwitch(i)}
                    style={{ background: on ? '#073B40' : '#FFFFFF' }}
                  >
                    <i
                      style={{
                        insetInlineStart: on ? '23px' : '3px',
                        background: on ? '#F5F0E6' : '#073B40',
                      }}
                    />
                  </button>
                </div>
              );
            })}
            <div
              style={{
                borderTop: '1px solid var(--line)',
                padding: '22px 26px 26px',
                background: 'var(--soft)',
                borderRadius: '0 0 3px 3px',
              }}
            >
              <div
                className="ur-inline-text"
                style={{
                  font: '600 10.5px/1 var(--sans)',
                  letterSpacing: '.14em',
                  textTransform: 'uppercase',
                  color: 'var(--copper-ink)',
                }}
              >
                {t.privacy.consentEyebrow}
              </div>
              <p
                style={{
                  margin: '10px 0 16px',
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: 'var(--ink)',
                }}
              >
                {t.privacy.consentText}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ cursor: 'pointer' }}
                  aria-pressed={consentDecision === 'approved'}
                  onClick={() =>
                    setConsentDecision((prev) => (prev === 'approved' ? 'none' : 'approved'))
                  }
                >
                  {t.privacy.approve}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ cursor: 'pointer' }}
                  aria-pressed={consentDecision === 'declined'}
                  onClick={() =>
                    setConsentDecision((prev) => (prev === 'declined' ? 'none' : 'declined'))
                  }
                >
                  {t.privacy.decline}
                </button>
              </div>
              {consentDecision !== 'none' && (
                <p
                  role="status"
                  style={{
                    margin: '12px 0 0',
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: consentDecision === 'approved' ? 'var(--sage-ink)' : 'var(--copper-ink)',
                  }}
                >
                  {consentDecision === 'approved'
                    ? t.privacy.approvedStatus
                    : t.privacy.declinedStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
