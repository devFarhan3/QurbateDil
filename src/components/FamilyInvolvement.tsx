import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';
import { PhotoSlot } from './PhotoSlot';

export function FamilyInvolvement() {
  const { t } = useLanguage();

  return (
    <section
      id="family"
      className="sect"
      style={{ paddingBlock: 136, background: 'var(--soft)' }}
      aria-labelledby="fam-h"
    >
      <div className="wrap fam-grid">
        <div className="fam-media rv">
          <PhotoSlot
            src={ASSETS.familyPhoto}
            alt={t.family.photoAlt}
            aspect="4 / 5"
            position="6% 50%"
            alignItems="flex-start"
            padding="28px"
          />
          <div className="portal" role="group" aria-label={t.family.portalAriaLabel}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '18px 22px',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <span
                className="ur-serif"
                style={{ font: '500 22px/1 var(--serif)', color: 'var(--teal)' }}
              >
                {t.family.portalTitle}
              </span>
              <span className="pill">{t.family.samplePill}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, padding: '16px 22px 0' }}>
              <span
                className="ur-inline-text"
                style={{
                  font: '600 12px/1 var(--sans)',
                  padding: '10px 14px',
                  background: 'var(--teal)',
                  color: 'var(--ivory)',
                  borderRadius: 2,
                }}
              >
                {t.family.candidateA}
              </span>
              <span
                className="ur-inline-text"
                style={{
                  font: '600 12px/1 var(--sans)',
                  padding: '10px 14px',
                  border: '1px solid var(--line-2)',
                  color: 'var(--mute-ink)',
                  borderRadius: 2,
                }}
              >
                {t.family.candidateB}
              </span>
            </div>
            <div
              style={{
                padding: '18px 22px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                className="ur-inline-text"
                style={{
                  font: '700 12px/1 var(--sans)',
                  letterSpacing: '.08em',
                  color: 'var(--teal)',
                }}
              >
                {t.family.proposalLabel}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  gap: '8px 12px',
                  fontSize: 13,
                  alignItems: 'center',
                }}
              >
                <span style={{ color: 'var(--mute-ink)' }}>{t.family.candidateResponseLabel}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 600,
                  }}
                >
                  <i
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: 'var(--sage)',
                    }}
                  />
                  {t.family.candidateResponseStatus}
                </span>
                <span style={{ color: 'var(--mute-ink)' }}>{t.family.familyResponseLabel}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 600,
                  }}
                >
                  <i
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: 'var(--copper)',
                    }}
                  />
                  {t.family.familyResponseStatus}
                </span>
              </div>
              <div
                style={{
                  paddingTop: 14,
                  borderTop: '1px solid var(--line)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  alignItems: 'center',
                  fontSize: 13,
                }}
              >
                <span style={{ color: 'var(--mute-ink)' }}>{t.family.meetingLabel}</span>
                <span style={{ fontWeight: 600 }}>{t.family.meetingStatus}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  fontSize: 12.5,
                  color: 'var(--teal)',
                  fontWeight: 600,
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
                >
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
                {t.family.messageBureau}
              </div>
            </div>
          </div>
        </div>

        <div className="rv">
          <p className="eyebrow">{t.family.eyebrow}</p>
          <h2 id="fam-h" className="hd h2" style={{ marginTop: 28 }}>
            {t.family.headingBefore}
            <em>{t.family.headingEm}</em>
            {t.family.headingAfter}
          </h2>
          <p className="lead" style={{ marginTop: 28, maxWidth: 520 }}>
            {t.family.lead}
          </p>
          <ul className="flist">
            {t.family.features.map((f) => (
              <li key={f.num}>
                <span className="fnum">{f.num}</span>
                <div>
                  <b>{f.title}</b>
                  <span>{f.desc}</span>
                </div>
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost" href="#family">
            {t.family.cta}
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
    </section>
  );
}
