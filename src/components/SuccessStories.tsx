import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';
import { PhotoSlot } from './PhotoSlot';

export function SuccessStories() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="stories"
      className="sect"
      style={{
        background: '#fff',
        borderBlock: '1px solid var(--line)',
        paddingBlock: 136,
      }}
      aria-labelledby="ss-h"
    >
      <div className="wrap">
        <div
          className="rv"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 720 }}>
            <p className="eyebrow">{t.stories.eyebrow}</p>
            <h2 id="ss-h" className="hd h2" style={{ marginTop: 28 }}>
              {t.stories.headingBefore}
              <em>{t.stories.headingEm}</em>
              {t.stories.headingAfter}
            </h2>
          </div>
          <span className="pill" style={{ padding: '8px 10px' }}>
            {t.stories.disclaimerPill}
          </span>
        </div>

        <div className="st-grid">
          <article className="rv" style={{ display: 'flex', flexDirection: 'column' }}>
            <PhotoSlot
              src={ASSETS.familyPhoto}
              alt={t.stories.photoAlt}
              aspect="16 / 10"
              position="50% 58%"
              padding="24px"
            />
            <div
              style={{
                paddingTop: 40,
                paddingInlineEnd: 8,
                paddingInlineStart: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  font: '400 80px/0.5 var(--serif)',
                  color: 'var(--copper)',
                  height: 34,
                }}
              >
                “
              </span>
              <p
                className="q"
                style={{
                  fontSize: lang === 'ur' ? 'clamp(22px, 2.2vw, 28px)' : 'clamp(26px, 2.6vw, 36px)',
                }}
              >
                {t.stories.featured.quote}
              </p>
              <div className="meta">
                <b style={{ color: 'var(--teal)', letterSpacing: '.1em' }}>
                  {t.stories.featured.couple}
                </b>
                <span className="dot" />
                <span>{t.stories.featured.city}</span>
                <span className="dot" />
                <span>{t.stories.featured.journey}</span>
              </div>
            </div>
          </article>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {t.stories.secondary.map((story) => (
              <article className="story rv" key={story.couple}>
                <span
                  aria-hidden="true"
                  style={{
                    font: '400 64px/0.5 var(--serif)',
                    color: 'var(--copper)',
                    height: 26,
                  }}
                >
                  “
                </span>
                <p className="q">{story.quote}</p>
                <div className="meta">
                  <b style={{ color: 'var(--teal)', letterSpacing: '.1em' }}>{story.couple}</b>
                  <span className="dot" />
                  <span>{story.city}</span>
                  <span className="dot" />
                  <span>{story.journey}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
