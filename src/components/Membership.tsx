import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

export function Membership() {
  const { t } = useLanguage();
  const { navigate, setInfoModal } = useNavigation();

  return (
    <section
      id="membership"
      className="sect"
      style={{ paddingBlock: 104 }}
      aria-labelledby="mb-h"
    >
      <div className="wrap">
        <div className="rv" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {t.membership.eyebrow}
          </p>
          <h2 id="mb-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.membership.headingBefore}
            <em>{t.membership.headingEm}</em>
            {t.membership.headingAfter}
          </h2>
        </div>

        <div className="plans" style={{ marginTop: 56 }}>
          {t.membership.plans.map((plan) => (
            <article className={`plan rv${plan.recommended ? ' rec' : ''}`} key={plan.id}>
              {plan.tag && <span className="tag">{plan.tag}</span>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="cur">{plan.currency}</span>
                <span className="amt tabular-nums">{plan.amount}</span>
                <span className="per">{plan.period}</span>
              </div>
              <ul className="feat" style={{ marginTop: 8 }}>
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
                href="#/signup"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('signup', { plan: plan.id });
                }}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 44, textAlign: 'center' }}>
          <button
            type="button"
            className="tlink"
            onClick={() => setInfoModal('plans')}
          >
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
          </button>
        </div>
      </div>
    </section>
  );
}
