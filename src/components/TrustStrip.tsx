import { useLanguage } from '../context/LanguageContext';

export function TrustStrip() {
  const { t } = useLanguage();
  const items = t.trustStrip.items;

  return (
    <section
      style={{ background: '#fff', borderBlock: '1px solid var(--line)' }}
      aria-label={t.trustStrip.ariaLabel}
    >
      <div className="wrap">
        <div className="trio">
          <div className="pillar rv">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="1.5" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <h3
              className="ur-inline-text"
              style={{
                margin: 0,
                font: '600 15px/1.35 var(--sans)',
                color: 'var(--teal)',
              }}
            >
              {items[0].title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.65,
                color: 'var(--mute-ink)',
              }}
            >
              {items[0].desc}
            </p>
          </div>
          <div className="pillar rv">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="8" r="3" />
              <circle cx="17" cy="9.5" r="2.2" />
              <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
              <path d="M15.8 14.3c2.5.3 4.2 2.3 4.2 5" />
            </svg>
            <h3
              className="ur-inline-text"
              style={{
                margin: 0,
                font: '600 15px/1.35 var(--sans)',
                color: 'var(--teal)',
              }}
            >
              {items[1].title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.65,
                color: 'var(--mute-ink)',
              }}
            >
              {items[1].desc}
            </p>
          </div>
          <div className="pillar rv">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="12" r="5" />
              <circle cx="15" cy="12" r="5" />
            </svg>
            <h3
              className="ur-inline-text"
              style={{
                margin: 0,
                font: '600 15px/1.35 var(--sans)',
                color: 'var(--teal)',
              }}
            >
              {items[2].title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.65,
                color: 'var(--mute-ink)',
              }}
            >
              {items[2].desc}
            </p>
          </div>
          <div className="pillar rv">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <h3
              className="ur-inline-text"
              style={{
                margin: 0,
                font: '600 15px/1.35 var(--sans)',
                color: 'var(--teal)',
              }}
            >
              {items[3].title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.65,
                color: 'var(--mute-ink)',
              }}
            >
              {items[3].desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
