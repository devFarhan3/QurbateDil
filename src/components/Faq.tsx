import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

export function Faq() {
  const { t } = useLanguage();
  const { setInfoModal } = useNavigation();
  const [faq, setFaq] = useState(0);

  return (
    <section id="faq" className="sect" style={{ paddingBlock: 104 }} aria-labelledby="fq-h">
      <div className="wrap faq-grid">
        <div className="rv">
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2 id="fq-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.faq.headingBefore}
            <em>{t.faq.headingEm}</em>
            {t.faq.headingAfter}
          </h2>
          <div style={{ marginTop: 32 }}>
            <button
              type="button"
              className="tlink"
              onClick={() => setInfoModal('support')}
            >
              {t.faq.contactLink}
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
        <div className="rv" style={{ borderBottom: '1px solid var(--line-2)' }}>
          {t.faq.items.map(([q, a], i) => {
            const open = faq === i;
            const bid = `faq-b${i}`;
            const pid = `faq-p${i}`;
            return (
              <div key={bid}>
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    className="faq-q"
                    id={bid}
                    aria-expanded={open}
                    aria-controls={pid}
                    onClick={() => setFaq(open ? -1 : i)}
                  >
                    <span>{q}</span>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        color: 'var(--copper-ink)',
                        transition: 'transform .35s',
                        transform: open ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                {open && (
                  <div className="faq-a" id={pid} role="region" aria-labelledby={bid}>
                    {a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
