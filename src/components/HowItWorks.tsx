import { useLanguage } from '../context/LanguageContext';

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how" className="sect" style={{ paddingBlock: '128px 136px' }} aria-labelledby="how-h">
      <div className="wrap">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
            gap: '32px 80px',
            alignItems: 'end',
          }}
        >
          <div className="rv">
            <p className="eyebrow">{t.howItWorks.eyebrow}</p>
            <h2 id="how-h" className="hd h2" style={{ marginTop: 28, maxWidth: 640 }}>
              {t.howItWorks.headingBefore}
              <em>{t.howItWorks.headingEm}</em>
              {t.howItWorks.headingAfter}
            </h2>
          </div>
        </div>
        <ol className="steps">
          {t.howItWorks.steps.map((step) => (
            <li className="step rv" key={step.num}>
              <span className="num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
