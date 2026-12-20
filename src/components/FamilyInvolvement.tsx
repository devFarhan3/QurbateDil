import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { ASSETS } from '../data';
import { PhotoSlot } from './PhotoSlot';

export function FamilyInvolvement() {
  const { t } = useLanguage();
  const { navigate } = useNavigation();

  return (
    <section
      id="family"
      className="sect"
      style={{
        background: 'var(--soft)',
        borderBlock: '1px solid var(--line)',
        paddingBlock: 104,
      }}
      aria-labelledby="fam-h"
    >
      <div className="wrap fam-grid">
        <div className="fam-media rv">
          <PhotoSlot
            src={ASSETS.familyLivingConversation}
            alt={t.family.photoAlt}
            aspect="4 / 4.6"
            position="50% 35%"
            padding="0"
          />
          <div className="portal" role="group" aria-label={t.family.portalAriaLabel}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 20px',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <span
                className="ur-serif"
                style={{ font: '500 21px/1 var(--serif)', color: 'var(--teal)' }}
              >
                {t.family.portalTitle}
              </span>
              <span className="pill">{t.family.samplePill}</span>
            </div>
            <div
              style={{
                padding: '16px 20px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                className="ltr-num"
                style={{
                  font: '700 11.5px/1 var(--sans)',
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
                <span style={{ color: 'var(--mute-ink)' }}>{t.family.candidateLabel}</span>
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
                  {t.family.candidateStatus}
                </span>
                <span style={{ color: 'var(--mute-ink)' }}>{t.family.familyLabel}</span>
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
                  {t.family.familyStatus}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="rv">
          <p className="eyebrow">{t.family.eyebrow}</p>
          <h2 id="fam-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.family.headingBefore}
            <em>{t.family.headingEm}</em>
            {t.family.headingAfter}
          </h2>
          <p className="lead" style={{ marginTop: 24, maxWidth: 480 }}>
            {t.family.lead}
          </p>
          <ul className="checks">
            {t.family.checks.map((item) => (
              <li key={item}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <a
            className="btn btn-primary"
            href="#/signup"
            onClick={(e) => {
              e.preventDefault();
              navigate('signup', { accountType: 'family' });
            }}
          >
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
