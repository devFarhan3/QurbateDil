import { useLanguage } from '../context/LanguageContext';

export function TrustStrip() {
  const { t } = useLanguage();
  const items = t.trustStrip.items;

  return (
    <section aria-label={t.trustStrip.ariaLabel} style={{ paddingBottom: 96 }}>
      <div className="wrap">
        <div className="band rv">
          <div>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E3B27D"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="1.5" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <b>{items[0].title}</b>
            <span>{items[0].desc}</span>
          </div>
          <div>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E3B27D"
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
            <b>{items[1].title}</b>
            <span>{items[1].desc}</span>
          </div>
          <div>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E3B27D"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="12" r="5" />
              <circle cx="15" cy="12" r="5" />
            </svg>
            <b>{items[2].title}</b>
            <span>{items[2].desc}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
