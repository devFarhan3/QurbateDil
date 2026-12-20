import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation, type AccountType, type PlanId } from '../context/NavigationContext';
import { ASSETS } from '../data';

export function SignupPage() {
  const { t } = useLanguage();
  const { navigate, selectedPlan, signupAccountType } = useNavigation();
  const { completeSignupWithGoogle, loading, error, clearError } = useAuth();

  const [accountType, setAccountType] = useState<AccountType>(signupAccountType);
  const [fullName, setFullName] = useState('');
  const [guardianRole, setGuardianRole] = useState('');
  const [city, setCity] = useState('Lahore');
  const [phone, setPhone] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [candidateAge, setCandidateAge] = useState('27');
  const [candidateGender, setCandidateGender] = useState<'male' | 'female'>('female');
  const [candidateEdu, setCandidateEdu] = useState('');
  const [candidateJob, setCandidateJob] = useState('');
  const [preferences, setPreferences] = useState('');
  const [plan, setPlan] = useState<PlanId>(selectedPlan);
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const defaultRoleText =
    accountType === 'family'
      ? t.auth.defaultGuardianRoleFamily
      : t.auth.defaultGuardianRoleIndividual;
  const effectiveGuardianRole = guardianRole || defaultRoleText;

  const handleRoleChange = (nextRole: AccountType) => {
    setAccountType(nextRole);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();

    if (
      !fullName.trim() ||
      !city.trim() ||
      !phone.trim() ||
      !candidateName.trim() ||
      !candidateEdu.trim() ||
      !candidateJob.trim()
    ) {
      setFormError(t.auth.validationErrorRequired);
      return;
    }

    if (!consent) {
      setFormError(t.auth.validationErrorConsent);
      return;
    }

    const numericAge = Number.parseInt(candidateAge, 10);
    const ok = await completeSignupWithGoogle({
      accountType,
      fullName: fullName.trim(),
      guardianRole: effectiveGuardianRole.trim(),
      city: city.trim(),
      phone: phone.trim(),
      candidateName: candidateName.trim(),
      candidateAge: Number.isFinite(numericAge) ? Math.min(80, Math.max(18, numericAge)) : 27,
      candidateGender,
      candidateEdu: candidateEdu.trim(),
      candidateJob: candidateJob.trim(),
      preferences: preferences.trim(),
      plan,
    });

    if (ok) {
      navigate('dashboard');
    }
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
            <p className="eyebrow on-dark">{t.auth.signupEyebrow}</p>
            <h1 className="hd h2" style={{ color: 'var(--ivory)', marginTop: 14, fontSize: 42 }}>
              {t.auth.signupTitle}
            </h1>
            <p className="lead" style={{ color: 'rgba(245,240,230,.82)', marginTop: 16, fontSize: 15.5 }}>
              {t.auth.signupSubtitle}
            </p>
            <div
              style={{
                marginTop: 28,
                paddingTop: 24,
                borderTop: '1px solid rgba(245,240,230,.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {t.trustStrip.items.map((item) => (
                <div key={item.title}>
                  <b style={{ display: 'block', fontSize: 15, color: 'var(--copper-lt)' }}>
                    {item.title}
                  </b>
                  <span style={{ fontSize: 13.5, color: 'rgba(245,240,230,.8)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </aside>

          <form className="auth-card" onSubmit={handleSubmit} noValidate>
            <p className="eyebrow">{t.auth.signupEyebrow}</p>
            <h2 className="hd h2" style={{ marginTop: 12, fontSize: 36 }}>
              {t.auth.signupTitle}
            </h2>

            {(formError || error) && (
              <div className="alert-err" style={{ marginTop: 20 }} role="alert">
                {formError || error}
              </div>
            )}

            <div style={{ marginTop: 26 }}>
              <label
                style={{
                  display: 'block',
                  font: '600 13px/1.3 var(--sans)',
                  color: 'var(--teal)',
                  marginBottom: 10,
                }}
              >
                {t.auth.accountTypeLabel}
              </label>
              <div className="role-grid">
                <button
                  type="button"
                  className="role-opt"
                  aria-pressed={accountType === 'individual'}
                  onClick={() => handleRoleChange('individual')}
                >
                  <b style={{ color: 'var(--teal)', fontSize: 15 }}>{t.auth.individualRole}</b>
                  <span style={{ fontSize: 13, color: 'var(--mute-ink)', lineHeight: 1.45 }}>
                    {t.auth.individualRoleDesc}
                  </span>
                </button>
                <button
                  type="button"
                  className="role-opt"
                  aria-pressed={accountType === 'family'}
                  onClick={() => handleRoleChange('family')}
                >
                  <b style={{ color: 'var(--teal)', fontSize: 15 }}>{t.auth.familyRole}</b>
                  <span style={{ fontSize: 13, color: 'var(--mute-ink)', lineHeight: 1.45 }}>
                    {t.auth.familyRoleDesc}
                  </span>
                </button>
              </div>
            </div>

            <div className="field-grid" style={{ marginTop: 22 }}>
              <div className="field">
                <label htmlFor="su-fullname">{t.auth.fullNameLabel} *</label>
                <input
                  id="su-fullname"
                  className="inp"
                  type="text"
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="su-role">{t.auth.guardianRoleLabel}</label>
                <input
                  id="su-role"
                  className="inp"
                  type="text"
                  maxLength={60}
                  placeholder={defaultRoleText}
                  value={guardianRole}
                  onChange={(e) => setGuardianRole(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="su-city">{t.auth.cityLabel} *</label>
                <select
                  id="su-city"
                  className="sel"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  {t.auth.cityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="su-phone">{t.auth.phoneLabel} *</label>
                <input
                  id="su-phone"
                  className="inp ltr-iso"
                  type="tel"
                  maxLength={32}
                  placeholder="+92 300 0000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div
              className="field-grid"
              style={{ marginTop: 22, paddingTop: 22, borderTop: '1px solid var(--line)' }}
            >
              <div className="field">
                <label htmlFor="su-cand-name">{t.auth.candidateNameLabel} *</label>
                <input
                  id="su-cand-name"
                  className="inp"
                  type="text"
                  maxLength={100}
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  required
                />
              </div>
              <div className="field-subgrid">
                <div className="field">
                  <label htmlFor="su-age">{t.auth.candidateAgeLabel}</label>
                  <input
                    id="su-age"
                    className="inp tabular-nums"
                    type="number"
                    min={18}
                    max={80}
                    value={candidateAge}
                    onChange={(e) => setCandidateAge(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="su-gender">{t.auth.candidateGenderLabel}</label>
                  <select
                    id="su-gender"
                    className="sel"
                    value={candidateGender}
                    onChange={(e) => setCandidateGender(e.target.value as 'male' | 'female')}
                  >
                    <option value="female">{t.auth.genderFemale}</option>
                    <option value="male">{t.auth.genderMale}</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="su-edu">{t.auth.candidateEduLabel} *</label>
                <input
                  id="su-edu"
                  className="inp"
                  type="text"
                  maxLength={120}
                  value={candidateEdu}
                  onChange={(e) => setCandidateEdu(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="su-job">{t.auth.candidateJobLabel} *</label>
                <input
                  id="su-job"
                  className="inp"
                  type="text"
                  maxLength={120}
                  value={candidateJob}
                  onChange={(e) => setCandidateJob(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field" style={{ marginTop: 18 }}>
              <label htmlFor="su-prefs">{t.auth.prefNotesLabel}</label>
              <textarea
                id="su-prefs"
                className="txt"
                maxLength={500}
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
              />
            </div>

            <div style={{ marginTop: 22 }}>
              <label
                style={{
                  display: 'block',
                  font: '600 13px/1.3 var(--sans)',
                  color: 'var(--teal)',
                  marginBottom: 10,
                }}
              >
                {t.auth.selectPlanLabel}
              </label>
              <div className="tier-grid">
                {t.membership.plans.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="tier-opt"
                    aria-pressed={plan === p.id}
                    onClick={() => setPlan(p.id)}
                  >
                    <b style={{ color: 'var(--teal)', fontSize: 15 }}>{p.name}</b>
                    <span className="tabular-nums" style={{ fontSize: 13.5, color: 'var(--copper-ink)', fontWeight: 600 }}>
                      {p.currency} {p.amount}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--mute-ink)' }}>{p.period}</span>
                  </button>
                ))}
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                marginTop: 22,
                fontSize: 13.5,
                lineHeight: 1.55,
                color: 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                style={{ marginTop: 3, width: 18, height: 18, accentColor: 'var(--teal)' }}
              />
              <span>{t.auth.consentLabel}</span>
            </label>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 24 }}
              disabled={loading}
            >
              <span>{t.auth.signupSubmit}</span>
              <span className="arr" aria-hidden="true">
                →
              </span>
            </button>

            <p
              style={{
                margin: '22px 0 0',
                fontSize: 14,
                color: 'var(--mute-ink)',
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span>{t.auth.haveAccount}</span>
              <button
                type="button"
                className="tlink"
                style={{ padding: 0 }}
                onClick={() => navigate('login')}
              >
                {t.auth.signInHere}
              </button>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
