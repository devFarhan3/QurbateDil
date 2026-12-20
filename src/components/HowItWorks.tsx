import { useLanguage } from '../context/LanguageContext';

export function HowItWorks() {
  const { t } = useLanguage();

  const renderIcon = (kind: 'profile' | 'rings' | 'chat') => {
    if (kind === 'profile') {
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
        </svg>
      );
    }
    if (kind === 'rings') {
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="12" r="5" />
          <circle cx="15" cy="12" r="5" />
        </svg>
      );
    }
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5h16v11H9l-5 4z" />
      </svg>
    );
  };

  return (
    <section id="how" className="sect" style={{ paddingBlock: 104 }} aria-labelledby="how-h">
      <div className="wrap">
        <div className="rv" style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {t.howItWorks.eyebrow}
          </p>
          <h2 id="how-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.howItWorks.headingBefore}
            <em>{t.howItWorks.headingEm}</em>
            {t.howItWorks.headingAfter}
          </h2>
        </div>
        <div className="cards3">
          {t.howItWorks.steps.map((step) => (
            <div className="fcard rv" key={step.title}>
              <span className="ic">{renderIcon(step.icon)}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
