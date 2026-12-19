import { useLanguage } from '../context/LanguageContext';

export function Membership() {
  const { t } = useLanguage();

  return (
    <section
      id="membership"
      className="sect"
      style={{ paddingBlock: 136 }}
      aria-labelledby="mb-h"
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
          <div>
            <p className="eyebrow">{t.membership.eyebrow}</p>
            <h2 id="mb-h" className="hd h2" style={{ marginTop: 28 }}>
              {t.membership.headingBefore}
              <em>{t.membership.headingEm}</em>
              {t.membership.headingAfter}
            </h2>
          </div>
          <p
            style={{
              margin: 0,
              maxWidth: 340,
              fontSize: 13.5,
              lineHeight: 1.65,
              color: 'var(--mute-ink)',
            }}
          >
            {t.membership.disclaimer}
          </p>
        </div>

        <div className="plans">
          {t.membership.plans.map((plan) => (
            <article className={`plan rv${plan.recommended ? ' rec' : ''}`} key={plan.amount}>
              {plan.tag && <span className="tag">{plan.tag}</span>}
              <h3>{plan.name}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--mute-ink)' }}>
                {plan.tagline}
              </p>
              <div className="price">
                <span className="cur">{plan.currency}</span>
                <span className="amt">{plan.amount}</span>
                <span className="per">{plan.period}</span>
              </div>
              <dl className="specs">
                {plan.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="feat">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <svg
                      width="16"
                      height="16"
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
                    {feat}
                  </li>
                ))}
              </ul>
              <a
                className={`btn ${plan.recommended ? 'btn-primary' : 'btn-ghost'}`}
                href="#register"
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 56, textAlign: 'center' }}>
          <a className="tlink" href="#membership">
            {t.membership.viewAll}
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
