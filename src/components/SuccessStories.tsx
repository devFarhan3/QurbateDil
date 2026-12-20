import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../data';

export function SuccessStories() {
  const { t, lang } = useLanguage();
  const slides = t.stories.slides;
  const [act, setAct] = useState(3);

  const tx = `translateX(calc(-1 * (${act} * (var(--tw) + var(--gap)) + var(--tw) / 2)))`;

  return (
    <section
      id="stories"
      className="sect"
      style={{
        background: '#fff',
        borderBlock: '1px solid var(--line)',
        paddingBlock: 104,
      }}
      aria-labelledby="ss-h"
    >
      <div className="wrap">
        <div className="rv" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            {t.stories.eyebrow}
          </p>
          <h2 id="ss-h" className="hd h2" style={{ marginTop: 26 }}>
            {t.stories.headingBefore}
            <em>{t.stories.headingEm}</em>
            {t.stories.headingAfter}
          </h2>
          <div style={{ marginTop: 22 }}>
            <span className="pill" style={{ padding: '8px 10px' }}>
              {t.stories.disclaimerPill}
            </span>
          </div>
        </div>
      </div>

      <div
        className="tiles"
        style={{ marginTop: 40 }}
        role="region"
        aria-roledescription="carousel"
        aria-label={t.stories.eyebrow}
      >
        <div className="track" style={{ transform: tx }}>
          {slides.map((slide, i) => {
            const on = act === i;
            const imgSrc =
              slide.image === 'tea' ? ASSETS.familyTeaHero : ASSETS.familyLivingConversation;
            return (
              <div
                key={slide.couple}
                className={`tile${on ? ' on' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`${slide.couple}, ${slide.city}`}
                aria-current={on}
                onClick={() => setAct(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setAct(i);
                  }
                }}
              >
                <img
                  src={imgSrc}
                  alt={`${slide.couple}, ${slide.city}`}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: slide.position }}
                />
                <i className="notch" aria-hidden="true" />
                <div className={`cap${lang === 'ur' ? ' rtl-cap' : ''}`}>
                  <b>{slide.couple}</b>
                  <span>{slide.city}</span>
                  <p className="q">{slide.quote}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sctl">
        <button
          type="button"
          className="ar"
          aria-label={t.stories.prevLabel}
          disabled={act === 0}
          onClick={() => setAct((prev) => Math.max(0, prev - 1))}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 12H4M10 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="dots">
          {slides.map((slide, i) => (
            <button
              key={slide.couple}
              type="button"
              aria-label={`${slide.couple}, ${slide.city}`}
              aria-current={act === i}
              onClick={() => setAct(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="ar"
          aria-label={t.stories.nextLabel}
          disabled={act === slides.length - 1}
          onClick={() => setAct((prev) => Math.min(slides.length - 1, prev + 1))}
        >
          <svg
            width="18"
            height="18"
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
    </section>
  );
}
