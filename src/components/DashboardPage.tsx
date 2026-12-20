import { useEffect, useState, type FormEvent } from 'react';
import {
  useAuth,
  type MeetingState,
  type ProposalResponseStatus,
} from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

type DashboardTab = 'overview' | 'matches' | 'familyPortal' | 'privacy' | 'membership';

function sanitizeRefId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function DashboardPage() {
  const { t, lang } = useLanguage();
  const { navigate } = useNavigation();
  const {
    profile,
    candidates,
    activeCandidateId,
    setActiveCandidateId,
    proposals,
    consentRequests,
    bureauMessages,
    signOut,
    addCandidate,
    sendProposal,
    toggleShortlist,
    requestPhotoAccess,
    updateProposalResponse,
    updateProposalMeeting,
    decideConsentRequest,
    updatePrivacyFlags,
    switchPlan,
    sendBureauMessage,
    error,
    clearError,
  } = useAuth();

  const [tab, setTab] = useState<DashboardTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [showAddCandidate, setShowAddCandidate] = useState(false);

  const [candName, setCandName] = useState('');
  const [candAge, setCandAge] = useState('26');
  const [candGender, setCandGender] = useState<'male' | 'female'>('female');
  const [candCity, setCandCity] = useState('Lahore');
  const [candEdu, setCandEdu] = useState('');
  const [candJob, setCandJob] = useState('');
  const [candPrefs, setCandPrefs] = useState('');

  const [meetingDrafts, setMeetingDrafts] = useState<Record<string, string>>({});
  const [msgText, setMsgText] = useState('');
  const [msgRef, setMsgRef] = useState('QD-2041');
  const [planMessage, setPlanMessage] = useState(false);

  useEffect(() => {
    setCityFilter('');
  }, [lang]);

  if (!profile) {
    return null;
  }

  const localizeCity = (raw: string) =>
    t.auth.cityOptions.find((opt) => opt.value.toLowerCase() === raw.toLowerCase())?.label ?? raw;

  const localizeRole = (raw: string) => {
    if (lang !== 'ur') return raw;
    if (raw === 'Parents / Guardians' || raw === 'Parent / Guardian') {
      return t.auth.defaultGuardianRoleFamily;
    }
    if (raw === 'Self') return t.auth.defaultGuardianRoleIndividual;
    return raw;
  };

  const localizeStarterText = (raw: string) => {
    if (lang !== 'ur') return raw;
    const map: Record<string, string> = {
      'Ahmed Household': 'احمد فیملی',
      'Sara Tariq': 'سارہ طارق',
      'Hina Ahmed': 'حنا احمد',
      'Zaid Ahmed': 'زید احمد',
      'M.Arch · NCA Lahore': 'ایم آرک · این سی اے لاہور',
      'Architect': 'ماہرِ تعمیرات (آرکیٹیکٹ)',
      'MS Computer Science · LUMS': 'ایم ایس کمپیوٹر سائنس · لمز',
      'BSc Electrical Engineering · UET': 'بی ایس سی الیکٹریکل انجینئرنگ · یو ای ٹی',
      'Senior Systems Engineer': 'سینیئر سسٹمز انجینئر',
      'MBA · LUMS': 'ایم بی اے · لمز',
      'Brand Strategist': 'برانڈ اسٹریٹجسٹ',
      'Seeking an educated, considerate household in Lahore or Islamabad with shared family values.':
        'لاہور یا اسلام آباد میں مشترکہ خاندانی اقدار رکھنے والے تعلیم یافتہ اور باوقار گھرانے کی تلاش۔',
      'Values family warmth, humility, and thoughtful communication.':
        'خاندانی گرمجوشی، عاجزی اور سنجیدہ گفتگو کو اہمیت دیتے ہیں۔',
      'Looking for an empathetic, career-oriented partner with optional parent coordination.':
        'والدین کی مشاورت کے ساتھ ہمدرد اور پیشہ ورانہ طور پر مستحکم شریکِ حیات کی تلاش۔',
      'Respectful, educated family in Lahore or Islamabad valuing mutual understanding.':
        'لاہور یا اسلام آباد میں باہمی افہام و تفہیم کو اہمیت دینے والا باوقار و تعلیم یافتہ خاندان۔',
      '28 · Lahore · MBBS · Physician': '28 · لاہور · ایم بی بی ایس · معالج',
      '29 · Islamabad · MBA · Product Manager': '29 · اسلام آباد · ایم بی اے · پروڈکٹ مینیجر',
      'Saturday · 5:00 PM PKT': 'ہفتہ · شام 5:00 بجے',
      'Sunday · 4:30 PM PKT': 'اتوار · شام 4:30 بجے',
      'Sunday · 6:00 PM PKT': 'اتوار · شام 6:00 بجے',
      'Assalam-o-Alaikum. Our Lahore bureau coordinator has verified family introduction request #QD-2041 and proposed Saturday 5:00 PM PKT for an initial household call.':
        'السلام علیکم۔ ہمارے لاہور بیورو رابطہ کار نے خاندانی تعارف کی درخواست #QD-2041 کی تصدیق کر دی ہے اور ابتدائی خاندانی گفتگو کے لیے ہفتہ شام 5:00 بجے کا وقت تجویز کیا ہے۔',
    };
    return map[raw] ?? raw;
  };

  const activeCandidate =
    candidates.find((c) => c.id === activeCandidateId) ?? candidates[0] ?? null;

  const remainingProposals = Math.max(0, profile.proposalsLimit - profile.proposalsUsed);
  const scheduledMeetingsCount = proposals.filter((p) => p.meetingState !== 'none').length;

  const distinctCities = Array.from(new Set(t.matchmaking.profiles.map((p) => p.city)));
  const filteredMatches = t.matchmaking.profiles.filter((item) => {
    const matchesCity = !cityFilter || item.city === cityFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.ref.toLowerCase().includes(q) ||
      item.edu.toLowerCase().includes(q) ||
      item.job.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  const handleAddCandidate = async (e: FormEvent) => {
    e.preventDefault();
    if (!candName.trim() || !candEdu.trim() || !candJob.trim()) return;
    const ageNum = Number.parseInt(candAge, 10);
    await addCandidate({
      name: candName.trim(),
      age: Number.isFinite(ageNum) ? Math.min(80, Math.max(18, ageNum)) : 26,
      gender: candGender,
      city: candCity.trim() || profile.city,
      education: candEdu.trim(),
      profession: candJob.trim(),
      preferences: candPrefs.trim(),
    });
    setCandName('');
    setCandEdu('');
    setCandJob('');
    setCandPrefs('');
    setShowAddCandidate(false);
  };

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    await sendBureauMessage(msgRef, msgText.trim());
    setMsgText('');
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('home');
  };

  const levelLabel = (v: number) =>
    v >= 85
      ? t.matchmaking.levels.strong
      : v >= 70
        ? t.matchmaking.levels.good
        : t.matchmaking.levels.partial;

  const tabsList: Array<{ key: DashboardTab; label: string }> = [
    { key: 'overview', label: t.dashboard.tabs.overview },
    { key: 'matches', label: t.dashboard.tabs.matches },
    { key: 'familyPortal', label: t.dashboard.tabs.familyPortal },
    { key: 'privacy', label: t.dashboard.tabs.privacy },
    { key: 'membership', label: t.dashboard.tabs.membership },
  ];

  return (
    <section className="dash-sect">
      <div className="wrap">
        <div className="dash-layout">
          <aside className="dash-side">
            <div style={{ paddingBottom: 18, borderBottom: '1px solid var(--line)' }}>
              <span className="pill">
                {profile.accountType === 'family'
                  ? t.dashboard.roleBadgeFamily
                  : t.dashboard.roleBadgeIndividual}
              </span>
              <h1 className="hd" style={{ fontSize: 28, marginTop: 10 }}>
                {localizeStarterText(profile.fullName)}
              </h1>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--mute-ink)' }}>
                {localizeCity(profile.city)} · {localizeRole(profile.guardianRole)}
              </p>
              <div
                style={{
                  marginTop: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  color: 'var(--sage-ink)',
                  fontWeight: 600,
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>{t.dashboard.verifiedLabel}</span>
              </div>
            </div>

            <nav className="dash-nav" aria-label={t.dashboard.title}>
              {tabsList.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="dash-tab"
                  aria-current={tab === item.key ? 'page' : undefined}
                  onClick={() => setTab(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
                onClick={handleSignOut}
              >
                {t.nav.signOut}
              </button>
            </div>
          </aside>

          <main className="dash-main">
            {error && (
              <div className="alert-err" role="alert">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={clearError}
                  style={{
                    marginInlineStart: 12,
                    background: 'transparent',
                    border: 0,
                    textDecoration: 'underline',
                    fontWeight: 600,
                    color: 'inherit',
                  }}
                >
                  {t.membership.closeLabel}
                </button>
              </div>
            )}

            {tab === 'overview' && (
              <>
                <div className="dash-panel">
                  <p className="eyebrow">{t.dashboard.title}</p>
                  <h2 className="hd h2" style={{ fontSize: 38, marginTop: 10 }}>
                    {t.dashboard.welcomePrefix} {localizeStarterText(profile.fullName)}
                  </h2>
                </div>

                <div className="kpi-grid">
                  <div className="kpi-card">
                    <span className="kpi-lbl">{t.dashboard.stats.matchesCount}</span>
                    <span className="kpi-val tabular-nums">{t.matchmaking.profiles.length}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-lbl">{t.dashboard.stats.pendingProposals}</span>
                    <span className="kpi-val tabular-nums">{proposals.length}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-lbl">{t.dashboard.stats.scheduledMeetings}</span>
                    <span className="kpi-val tabular-nums">{scheduledMeetingsCount}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-lbl">{t.dashboard.stats.proposalsRemaining}</span>
                    <span className="kpi-val tabular-nums">
                      {remainingProposals} / {profile.proposalsLimit}
                    </span>
                  </div>
                </div>

                <div className="portal-grid">
                  <div className="dash-panel">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <h3 className="hd" style={{ fontSize: 28 }}>
                        {t.dashboard.overview.activeCandidate}
                      </h3>
                      {candidates.length > 1 && (
                        <select
                          aria-label={t.dashboard.overview.switchCandidate}
                          className="sel"
                          style={{ width: 'auto', minWidth: 180 }}
                          value={activeCandidate?.id ?? ''}
                          onChange={(e) => setActiveCandidateId(e.target.value)}
                        >
                          {candidates.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.code} · {localizeStarterText(c.name)}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    {activeCandidate && (
                      <div
                        style={{
                          marginTop: 18,
                          padding: 18,
                          background: 'var(--soft)',
                          border: '1px solid var(--line)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 12,
                          }}
                        >
                          <b style={{ fontSize: 17, color: 'var(--teal)' }}>
                            {localizeStarterText(activeCandidate.name)} ({activeCandidate.age})
                          </b>
                          <span className="pill ltr-iso">{activeCandidate.code}</span>
                        </div>
                        <p style={{ margin: '8px 0 4px', fontSize: 14, color: 'var(--ink)' }}>
                          {localizeStarterText(activeCandidate.education)} ·{' '}
                          {localizeStarterText(activeCandidate.profession)} ·{' '}
                          {localizeCity(activeCandidate.city)}
                        </p>
                        {activeCandidate.preferences && (
                          <p style={{ margin: '8px 0 0', fontSize: 13.5, color: 'var(--mute-ink)' }}>
                            {localizeStarterText(activeCandidate.preferences)}
                          </p>
                        )}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setTab('matches')}
                      >
                        {t.dashboard.overview.viewMatchesBtn}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setTab('familyPortal');
                          setShowAddCandidate(true);
                        }}
                      >
                        {t.dashboard.overview.addCandidateBtn}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setTab('privacy')}
                      >
                        {t.dashboard.overview.managePrivacyBtn}
                      </button>
                    </div>
                  </div>

                  <div className="dash-panel" style={{ background: 'var(--teal)', color: 'var(--ivory)' }}>
                    <p className="eyebrow on-dark">{t.dashboard.overview.bureauNoteTitle}</p>
                    <p style={{ margin: '14px 0 0', fontSize: 14.5, lineHeight: 1.65, color: 'rgba(245,240,230,.88)' }}>
                      {t.dashboard.overview.bureauNoteBody}
                    </p>
                    <div
                      style={{
                        marginTop: 22,
                        paddingTop: 18,
                        borderTop: '1px solid rgba(245,240,230,.2)',
                      }}
                    >
                      <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.14em', color: 'var(--copper-lt)' }}>
                        {t.dashboard.overview.recentActivity}
                      </span>
                      <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {proposals.slice(0, 2).map((p) => (
                          <div key={p.id} style={{ fontSize: 13.5, color: 'var(--ivory)' }}>
                            <span className="ltr-iso" style={{ fontWeight: 600 }}>
                              #{p.targetRef}
                            </span>{' '}
                            · {localizeStarterText(p.targetSummary)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {tab === 'matches' && (
              <div className="dash-panel">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <p className="eyebrow">{t.dashboard.tabs.matches}</p>
                    <h2 className="hd" style={{ fontSize: 34, marginTop: 8 }}>
                      {t.dashboard.matches.heading}
                    </h2>
                  </div>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', flex: '1 1 240px', justifyContent: 'flex-end' }}>
                    <input
                      className="inp"
                      style={{ flex: '1 1 180px', maxWidth: 280 }}
                      type="search"
                      placeholder={t.dashboard.matches.searchPlaceholder}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select
                      className="sel"
                      style={{ width: 'auto', minWidth: 150 }}
                      value={cityFilter}
                      onChange={(e) => setCityFilter(e.target.value)}
                    >
                      <option value="">{t.dashboard.matches.allCities}</option>
                      {distinctCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {filteredMatches.length === 0 ? (
                  <div style={{ padding: '48px 20px', textAlign: 'center' }}>
                    <p className="lead">{t.dashboard.matches.emptyState}</p>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ marginTop: 16 }}
                      onClick={() => {
                        setSearchTerm('');
                        setCityFilter('');
                      }}
                    >
                      {t.dashboard.matches.resetFilters}
                    </button>
                  </div>
                ) : (
                  <div className="match-grid" style={{ marginTop: 24 }}>
                    {filteredMatches.map((m) => {
                      const cleanRef = sanitizeRefId(m.ref);
                      const isSent = proposals.some((p) => p.targetRef === cleanRef);
                      const isShortlisted = profile.shortlistedRefs.includes(cleanRef);
                      const isPhotoReq = profile.photoRequestedRefs.includes(cleanRef);

                      return (
                        <article key={m.ref} className="match-card">
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 10,
                            }}
                          >
                            <div>
                              <span className="pill ltr-iso">#{cleanRef}</span>
                              <h3 className="hd" style={{ fontSize: 26, marginTop: 8 }}>
                                {m.age} · {m.city}
                              </h3>
                              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--mute-ink)' }}>
                                {m.edu} · {m.job}
                              </p>
                            </div>
                            <div style={{ textAlign: 'end' }}>
                              <b className="tabular-nums" style={{ fontSize: 26, fontFamily: 'var(--serif)', color: 'var(--teal)' }}>
                                {m.match}
                              </b>
                              <span style={{ display: 'block', fontSize: 11.5, color: 'var(--mute-ink)' }}>
                                {t.matchmaking.compatibilityLabel}
                              </span>
                            </div>
                          </div>

                          <div
                            style={{
                              paddingTop: 12,
                              borderTop: '1px solid var(--line)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 8,
                            }}
                          >
                            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--teal)' }}>
                              {t.dashboard.matches.compatibilityBreakdown}
                            </span>
                            {t.matchmaking.breakdownLabels.map((lbl, idx) => {
                              const score = m.c[idx] ?? 75;
                              return (
                                <div key={lbl}>
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      fontSize: 12,
                                      color: 'var(--mute-ink)',
                                      marginBottom: 4,
                                    }}
                                  >
                                    <span>{lbl}</span>
                                    <span className="tabular-nums">{levelLabel(score)}</span>
                                  </div>
                                  <div className="bar">
                                    <i style={{ width: `${score}%` }} />
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', paddingTop: 10 }}>
                            <button
                              type="button"
                              className={isSent ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm'}
                              disabled={isSent || remainingProposals <= 0}
                              onClick={() => activeCandidate && sendProposal(m, activeCandidate.id)}
                            >
                              {isSent
                                ? t.dashboard.matches.proposalSent
                                : t.dashboard.matches.sendProposal}
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => toggleShortlist(cleanRef)}
                            >
                              {isShortlisted
                                ? t.dashboard.matches.shortlisted
                                : t.dashboard.matches.shortlist}
                            </button>
                            <button
                              type="button"
                              className="tlink"
                              disabled={isPhotoReq}
                              onClick={() => requestPhotoAccess(cleanRef)}
                            >
                              {isPhotoReq
                                ? t.dashboard.matches.photoRequested
                                : t.dashboard.matches.requestPhoto}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {tab === 'familyPortal' && (
              <>
                <div className="dash-panel">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <p className="eyebrow">{t.dashboard.tabs.familyPortal}</p>
                      <h2 className="hd" style={{ fontSize: 34, marginTop: 8 }}>
                        {t.dashboard.familyPortal.heading}
                      </h2>
                      <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--mute-ink)' }}>
                        {t.dashboard.familyPortal.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setShowAddCandidate((s) => !s)}
                    >
                      {t.dashboard.overview.addCandidateBtn}
                    </button>
                  </div>

                  {showAddCandidate && (
                    <form
                      onSubmit={handleAddCandidate}
                      style={{
                        marginTop: 22,
                        padding: 20,
                        background: 'var(--soft)',
                        border: '1px solid var(--line)',
                      }}
                    >
                      <h3 className="hd" style={{ fontSize: 24, marginBottom: 14 }}>
                        {t.dashboard.familyPortal.addCandidateTitle}
                      </h3>
                      <div className="field-grid">
                        <div className="field">
                          <label htmlFor="ac-name">{t.auth.candidateNameLabel}</label>
                          <input
                            id="ac-name"
                            className="inp"
                            value={candName}
                            onChange={(e) => setCandName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="field-subgrid">
                          <div className="field">
                            <label htmlFor="ac-age">{t.auth.candidateAgeLabel}</label>
                            <input
                              id="ac-age"
                              className="inp tabular-nums"
                              type="number"
                              min={18}
                              max={80}
                              value={candAge}
                              onChange={(e) => setCandAge(e.target.value)}
                            />
                          </div>
                          <div className="field">
                            <label htmlFor="ac-gender">{t.auth.candidateGenderLabel}</label>
                            <select
                              id="ac-gender"
                              className="sel"
                              value={candGender}
                              onChange={(e) => setCandGender(e.target.value as 'male' | 'female')}
                            >
                              <option value="female">{t.auth.genderFemale}</option>
                              <option value="male">{t.auth.genderMale}</option>
                            </select>
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor="ac-city">{t.auth.cityLabel}</label>
                          <select
                            id="ac-city"
                            className="sel"
                            value={candCity}
                            onChange={(e) => setCandCity(e.target.value)}
                          >
                            {t.auth.cityOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor="ac-edu">{t.auth.candidateEduLabel}</label>
                          <input
                            id="ac-edu"
                            className="inp"
                            value={candEdu}
                            onChange={(e) => setCandEdu(e.target.value)}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="ac-job">{t.auth.candidateJobLabel}</label>
                          <input
                            id="ac-job"
                            className="inp"
                            value={candJob}
                            onChange={(e) => setCandJob(e.target.value)}
                            required
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="ac-prefs">{t.auth.prefNotesLabel}</label>
                          <input
                            id="ac-prefs"
                            className="inp"
                            value={candPrefs}
                            onChange={(e) => setCandPrefs(e.target.value)}
                          />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                        <button type="submit" className="btn btn-primary btn-sm">
                          {t.dashboard.familyPortal.addCandidateSave}
                        </button>
                      </div>
                    </form>
                  )}

                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                    {candidates.map((cand) => (
                      <button
                        key={cand.id}
                        type="button"
                        className="role-opt"
                        style={{ flex: '1 1 220px' }}
                        aria-pressed={activeCandidate?.id === cand.id}
                        onClick={() => setActiveCandidateId(cand.id)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <b style={{ color: 'var(--teal)' }}>{localizeStarterText(cand.name)}</b>
                          <span className="pill ltr-iso">{cand.code}</span>
                        </div>
                        <span style={{ fontSize: 13, color: 'var(--mute-ink)' }}>
                          {cand.age} · {localizeCity(cand.city)} · {localizeStarterText(cand.education)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="portal-grid">
                  <div className="dash-panel">
                    <h3 className="hd" style={{ fontSize: 28, marginBottom: 18 }}>
                      {t.dashboard.familyPortal.proposalsHeading}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      {proposals.map((prop) => (
                        <div
                          key={prop.id}
                          style={{
                            border: '1px solid var(--line)',
                            padding: 18,
                            background: 'var(--soft)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 14,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                            <div>
                              <span className="pill ltr-iso">#{prop.targetRef}</span>
                              <div style={{ fontWeight: 600, marginTop: 6, color: 'var(--teal)' }}>
                                {localizeStarterText(prop.targetSummary)}
                              </div>
                            </div>
                            <b className="tabular-nums" style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--teal)' }}>
                              {prop.compatibility}%
                            </b>
                          </div>

                          <div className="field-grid">
                            <div className="field">
                              <label htmlFor={`cand-res-${prop.id}`}>
                                {t.dashboard.familyPortal.candidateResponse}
                              </label>
                              <select
                                id={`cand-res-${prop.id}`}
                                className="sel"
                                value={prop.candidateStatus}
                                onChange={(e) =>
                                  updateProposalResponse(
                                    prop.id,
                                    'candidate',
                                    e.target.value as ProposalResponseStatus,
                                  )
                                }
                              >
                                <option value="interested">
                                  {t.dashboard.familyPortal.statuses.interested}
                                </option>
                                <option value="under_review">
                                  {t.dashboard.familyPortal.statuses.underReview}
                                </option>
                                <option value="declined">
                                  {t.dashboard.familyPortal.statuses.declined}
                                </option>
                              </select>
                            </div>
                            <div className="field">
                              <label htmlFor={`fam-res-${prop.id}`}>
                                {t.dashboard.familyPortal.familyResponse}
                              </label>
                              <select
                                id={`fam-res-${prop.id}`}
                                className="sel"
                                value={prop.familyStatus}
                                onChange={(e) =>
                                  updateProposalResponse(
                                    prop.id,
                                    'family',
                                    e.target.value as ProposalResponseStatus,
                                  )
                                }
                              >
                                <option value="interested">
                                  {t.dashboard.familyPortal.statuses.interested}
                                </option>
                                <option value="under_review">
                                  {t.dashboard.familyPortal.statuses.underReview}
                                </option>
                                <option value="declined">
                                  {t.dashboard.familyPortal.statuses.declined}
                                </option>
                              </select>
                            </div>
                          </div>

                          <div style={{ paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--teal)' }}>
                              {t.dashboard.familyPortal.meetingHeading}:{' '}
                              {prop.meetingState === 'confirmed'
                                ? `${t.dashboard.familyPortal.meetingConfirmed} · ${localizeStarterText(prop.meetingTime)}`
                                : prop.meetingState === 'proposed'
                                  ? `${t.dashboard.familyPortal.meetingProposed} · ${localizeStarterText(prop.meetingTime)}`
                                  : t.dashboard.familyPortal.noMeetings}
                            </span>
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
                              <input
                                className="inp"
                                style={{ flex: '1 1 180px' }}
                                type="text"
                                placeholder={t.dashboard.familyPortal.rescheduleLabel}
                                value={meetingDrafts[prop.id] ?? localizeStarterText(prop.meetingTime)}
                                onChange={(e) =>
                                  setMeetingDrafts((prev) => ({
                                    ...prev,
                                    [prop.id]: e.target.value,
                                  }))
                                }
                              />
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                  const nextTime =
                                    meetingDrafts[prop.id] ||
                                    prop.meetingTime ||
                                    t.dashboard.familyPortal.defaultMeetingSlot;
                                  const nextState: MeetingState = 'confirmed';
                                  void updateProposalMeeting(prop.id, nextTime, nextState);
                                }}
                              >
                                {t.dashboard.familyPortal.confirmMeeting}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dash-panel">
                    <h3 className="hd" style={{ fontSize: 28, marginBottom: 16 }}>
                      {t.dashboard.familyPortal.bureauChatHeading}
                    </h3>
                    <div className="msg-list">
                      {bureauMessages.map((msg) => (
                        <div key={msg.id} className={`msg-item ${msg.sender}`}>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--copper-ink)', marginBottom: 4 }}>
                            {msg.sender === 'bureau'
                              ? t.dashboard.familyPortal.bureauSenderName
                              : localizeStarterText(profile.fullName)}{' '}
                            · <span className="ltr-iso">#{msg.proposalRef}</span>
                          </div>
                          <div>{localizeStarterText(msg.text)}</div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendMessage} style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <select
                        className="sel"
                        value={msgRef}
                        onChange={(e) => setMsgRef(e.target.value)}
                      >
                        {proposals.map((p) => (
                          <option key={p.id} value={p.targetRef}>
                            #{p.targetRef}
                          </option>
                        ))}
                      </select>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <input
                          className="inp"
                          style={{ flex: '1 1 180px' }}
                          type="text"
                          maxLength={600}
                          placeholder={t.dashboard.familyPortal.bureauInputPlaceholder}
                          value={msgText}
                          onChange={(e) => setMsgText(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary btn-sm">
                          {t.dashboard.familyPortal.sendBtn}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </>
            )}

            {tab === 'privacy' && (
              <div className="portal-grid">
                <div className="dash-panel">
                  <p className="eyebrow">{t.dashboard.tabs.privacy}</p>
                  <h2 className="hd" style={{ fontSize: 34, marginTop: 8 }}>
                    {t.dashboard.privacyTab.heading}
                  </h2>
                  <p style={{ margin: '8px 0 20px', fontSize: 14.5, color: 'var(--mute-ink)' }}>
                    {t.dashboard.privacyTab.subtitle}
                  </p>

                  <div>
                    <div className="switch-row">
                      <div>
                        <b style={{ display: 'block', color: 'var(--teal)' }}>
                          {t.privacy.options[0].title}
                        </b>
                        <span style={{ fontSize: 13.5, color: 'var(--mute-ink)' }}>
                          {t.privacy.options[0].desc}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        className="switch-btn"
                        aria-checked={profile.privacyVisibility}
                        aria-label={t.privacy.options[0].title}
                        onClick={() =>
                          updatePrivacyFlags({ privacyVisibility: !profile.privacyVisibility })
                        }
                      >
                        <i />
                      </button>
                    </div>

                    <div className="switch-row">
                      <div>
                        <b style={{ display: 'block', color: 'var(--teal)' }}>
                          {t.privacy.options[1].title}
                        </b>
                        <span style={{ fontSize: 13.5, color: 'var(--mute-ink)' }}>
                          {t.privacy.options[1].desc}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        className="switch-btn"
                        aria-checked={profile.privacyContact}
                        aria-label={t.privacy.options[1].title}
                        onClick={() =>
                          updatePrivacyFlags({ privacyContact: !profile.privacyContact })
                        }
                      >
                        <i />
                      </button>
                    </div>

                    <div className="switch-row" style={{ borderBottom: 0 }}>
                      <div>
                        <b style={{ display: 'block', color: 'var(--teal)' }}>
                          {t.privacy.options[2].title}
                        </b>
                        <span style={{ fontSize: 13.5, color: 'var(--mute-ink)' }}>
                          {t.privacy.options[2].desc}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        className="switch-btn"
                        aria-checked={profile.privacyPhotos}
                        aria-label={t.privacy.options[2].title}
                        onClick={() =>
                          updatePrivacyFlags({ privacyPhotos: !profile.privacyPhotos })
                        }
                      >
                        <i />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="dash-panel">
                  <h3 className="hd" style={{ fontSize: 28, marginBottom: 16 }}>
                    {t.dashboard.privacyTab.consentRequestsHeading}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {consentRequests.map((req) => (
                      <div
                        key={req.id}
                        style={{
                          padding: 16,
                          border: '1px solid var(--line)',
                          background: 'var(--soft)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <b className="ltr-iso" style={{ color: 'var(--teal)' }}>
                            #{req.fromRef}
                          </b>
                          <span className="pill">{t.dashboard.privacyTab.scopeLabels[req.scope]}</span>
                        </div>
                        <p style={{ margin: '6px 0 12px', fontSize: 13.5, color: 'var(--mute-ink)' }}>
                          {localizeCity(req.fromCity)} ·{' '}
                          {req.status === 'pending'
                            ? t.dashboard.privacyTab.pending
                            : req.status === 'approved'
                              ? t.dashboard.privacyTab.approved
                              : t.dashboard.privacyTab.declined}
                        </p>
                        {req.status === 'pending' && (
                          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => decideConsentRequest(req.id, 'approved')}
                            >
                              {t.dashboard.privacyTab.approve}
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => decideConsentRequest(req.id, 'declined')}
                            >
                              {t.dashboard.privacyTab.decline}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'membership' && (
              <div className="dash-panel">
                <p className="eyebrow">{t.dashboard.tabs.membership}</p>
                <h2 className="hd" style={{ fontSize: 34, marginTop: 8 }}>
                  {t.dashboard.membershipTab.heading}
                </h2>

                {planMessage && (
                  <div className="alert-ok" style={{ marginTop: 18 }}>
                    {t.dashboard.membershipTab.switchPlanSuccess}
                  </div>
                )}

                <div
                  style={{
                    marginTop: 22,
                    padding: 20,
                    background: 'var(--soft)',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 16,
                  }}
                >
                  <div>
                    <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--copper-ink)' }}>
                      {t.dashboard.membershipTab.currentPlan}
                    </span>
                    <div className="hd" style={{ fontSize: 32, marginTop: 4 }}>
                      {t.membership.plans.find((p) => p.id === profile.plan)?.name}
                    </div>
                  </div>
                  <div style={{ minWidth: 220 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                      <span>{t.dashboard.stats.proposalsRemaining}</span>
                      <b className="tabular-nums">
                        {remainingProposals} / {profile.proposalsLimit}
                      </b>
                    </div>
                    <div className="bar">
                      <i
                        style={{
                          width: `${Math.min(100, Math.round((remainingProposals / Math.max(1, profile.proposalsLimit)) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="plans" style={{ marginTop: 28 }}>
                  {t.membership.plans.map((p) => {
                    const isCurrent = profile.plan === p.id;
                    return (
                      <article
                        key={p.id}
                        className={isCurrent ? 'plan rec' : 'plan'}
                        style={{ padding: '32px 24px 24px' }}
                      >
                        {isCurrent && <span className="tag">{t.dashboard.membershipTab.activeBadge}</span>}
                        <h3 style={{ fontSize: 30 }}>{p.name}</h3>
                        <p style={{ margin: 0, fontSize: 14, color: 'var(--mute-ink)' }}>{p.tagline}</p>
                        <div className="price">
                          <span className="cur">{p.currency}</span>
                          <span className="amt tabular-nums">{p.amount}</span>
                          <span className="per">{p.period}</span>
                        </div>
                        <ul className="feat">
                          {p.features.map((f) => (
                            <li key={f}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                <path d="M20 6L9 17l-5-5" />
                              </svg>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className={isCurrent ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm'}
                          disabled={isCurrent}
                          onClick={async () => {
                            await switchPlan(p.id);
                            setPlanMessage(true);
                          }}
                        >
                          {isCurrent
                            ? t.dashboard.membershipTab.activeBadge
                            : t.dashboard.membershipTab.selectPlan}
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
