import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { useAuth } from '../context/AuthContext';
import { ASSETS } from '../data';

export function LoginPage() {
  const { t } = useLanguage();
  const { navigate } = useNavigation();
  const { signInWithGoogle, enterDemoAccount, loading, error, clearError } = useAuth();

  const handleGoogleLogin = async () => {
    const ok = await signInWithGoogle();
    if (ok) navigate('dashboard');
  };

  const handleDemo = (type: 'family' | 'individual') => {
    enterDemoAccount(type);
    navigate('dashboard');
  };

  return (
    <section className="auth-sect">
      <div className="wrap">
        <button
          type="button"
          className="tlink"
          style={{ marginBottom: 28 }}
          onClick={() => navigate('home')}
        >
          <span className="arr" aria-hidden="true">
            ←
          </span>
          <span>{t.auth.backHome}</span>
        </button>

        <div className="auth-shell">
          <aside className="auth-aside">
            <img
              src={ASSETS.markIvory}
              alt=""
              width={48}
              height={38}
              style={{ height: 38, width: 'auto', marginBottom: 24 }}
            />
            <p className="eyebrow on-dark">{t.auth.loginEyebrow}</p>
            <h1 className="hd h2" style={{ color: 'var(--ivory)', marginTop: 14, fontSize: 42 }}>
              {t.auth.loginTitle}
            </h1>
            <p className="lead" style={{ color: 'rgba(245,240,230,.82)', marginTop: 16, fontSize: 15.5 }}>
              {t.auth.loginSubtitle}
            </p>
            <ul className="checks" style={{ marginTop: 32, marginBottom: 0 }}>
              {t.family.checks.map((item) => (
                <li key={item} style={{ color: 'rgba(245,240,230,.9)', fontSize: 14.5 }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--copper-lt)"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="auth-card">
            <p className="eyebrow">{t.auth.loginEyebrow}</p>
            <h2 className="hd h2" style={{ marginTop: 12, fontSize: 36 }}>
              {t.auth.loginTitle}
            </h2>
            <p className="lead" style={{ marginTop: 10, fontSize: 15 }}>
              {t.auth.loginSubtitle}
            </p>

            {error && (
              <div className="alert-err" style={{ marginTop: 20 }} role="alert">
                <div>{error}</div>
                <button
                  type="button"
                  onClick={clearError}
                  style={{
                    marginTop: 6,
                    background: 'transparent',
                    border: 0,
                    padding: 0,
                    fontWeight: 600,
                    textDecoration: 'underline',
                    color: 'inherit',
                  }}
                >
                  {t.membership.closeLabel}
                </button>
              </div>
            )}

            <div style={{ marginTop: 28 }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={loading}
                onClick={handleGoogleLogin}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.92h5.27c-.45 2.38-2.46 3.92-5.27 3.92a6.02 6.02 0 1 1 0-12.04c1.56 0 2.94.57 4.02 1.5l2.14-2.14A9.04 9.04 0 0 0 12.18 3a9 9 0 1 0 0 18c4.95 0 9.17-3.48 9.17-9 0-.62-.06-1.08-.15-1.6z"
                  />
                </svg>
                <span>{t.auth.googleContinue}</span>
              </button>
            </div>

            <div
              style={{
                marginTop: 32,
                paddingTop: 28,
                borderTop: '1px solid var(--line)',
              }}
            >
              <p
                style={{
                  margin: '0 0 14px',
                  font: '600 12px/1.2 var(--sans)',
                  letterSpacing: '.14em',
                  textTransform: 'uppercase',
                  color: 'var(--copper-ink)',
                }}
              >
                {t.auth.demoHeading}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => handleDemo('family')}
                >
                  <span>{t.auth.demoFamilyBtn}</span>
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                  onClick={() => handleDemo('individual')}
                >
                  <span>{t.auth.demoIndividualBtn}</span>
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </div>

            <p
              style={{
                margin: '28px 0 0',
                fontSize: 14,
                color: 'var(--mute-ink)',
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span>{t.auth.noAccount}</span>
              <button
                type="button"
                className="tlink"
                style={{ padding: 0 }}
                onClick={() => navigate('signup')}
              >
                {t.auth.createOne}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
