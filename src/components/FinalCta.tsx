import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { ASSETS } from '../data';

export function FinalCta() {
  const { t, lang } = useLanguage();
  const { navigate, scrollToSection } = useNavigation();

  return (
    <section
      id="register"
      className="cta sect"
      style={{ paddingBlock: 88 }}
      aria-labelledby="cta-h"
    >
      <img
        src={ASSETS.markIvory}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          insetInlineEnd: -40,
          top: '50%',
          width: 'min(460px, 50vw)',
          height: 'auto',
          transform: 'translateY(-50%)',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      />
      <div
        className="wrap"
        style={{
          position: 'relative',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '36px 56px',
        }}
      >
        <h2
          id="cta-h"
          className="hd rv"
          style={{
            color: 'var(--ivory)',
            fontSize: lang === 'ur' ? 'clamp(30px, 3.6vw, 48px)' : 'clamp(34px, 4vw, 56px)',
            maxWidth: 640,
          }}
        >
          {t.finalCta.headingBefore}
          <em style={{ color: 'var(--copper-lt)' }}>{t.finalCta.headingEm}</em>
          {t.finalCta.headingAfter}
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <a
            className="btn btn-ivory"
            href="#/signup"
            onClick={(e) => {
              e.preventDefault();
              navigate('signup');
            }}
          >
            {t.finalCta.primaryCta}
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
          <a
            className="btn btn-line-light"
            href="#how"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('how');
            }}
          >
            {t.finalCta.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
