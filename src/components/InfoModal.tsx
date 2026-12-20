import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';

export function InfoModal() {
  const { t } = useLanguage();
  const { infoModal, setInfoModal, navigate } = useNavigation();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (infoModal === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoModal('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [infoModal, setInfoModal]);

  if (infoModal === 'none') return null;

  const close = () => {
    setSent(false);
    setInfoModal('none');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073B40]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F8F6F1] border border-[#D6CEBE] p-6 sm:p-10 shadow-2xl"
        style={{ borderRadius: 2 }}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E0D5]">
          <h2 className="hd text-2xl sm:text-3xl">
            {infoModal === 'plans' && t.membership.modalTitle}
            {infoModal === 'privacy' && t.modals.privacyTitle}
            {infoModal === 'terms' && t.modals.termsTitle}
            {infoModal === 'support' && t.modals.supportTitle}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={t.membership.closeLabel}
            className="p-2 text-[#073B40] border border-[#D6CEBE] bg-white hover:bg-[#073B40] hover:text-[#F5F0E6] transition-colors"
            style={{ borderRadius: 2 }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {infoModal === 'plans' && (
          <div className="mt-6 space-y-6">
            <p className="text-sm text-[#5C615C] leading-relaxed">{t.membership.disclaimer}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.membership.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col bg-white p-5 border ${
                    plan.recommended ? 'border-[#073B40] border-2' : 'border-[#E6E0D5]'
                  }`}
                >
                  <div className="text-2xl font-medium text-[#073B40]" style={{ fontFamily: 'var(--serif)' }}>
                    {plan.name}
                  </div>
                  <div className="mt-2 pb-4 border-b border-[#E6E0D5] flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold text-[#5C615C]">{plan.currency}</span>
                    <span
                      className="text-2xl font-medium text-[#073B40] tabular-nums"
                      style={{ fontFamily: 'var(--serif)' }}
                    >
                      {plan.amount}
                    </span>
                    <span className="text-xs text-[#5C615C]">{plan.period}</span>
                  </div>
                  <dl className="mt-4 space-y-2.5 text-xs flex-1">
                    {plan.specs.map((s) => (
                      <div key={s.label} className="flex justify-between gap-2 pb-2 border-b border-[#F5F0E6]">
                        <dt className="text-[#5C615C]">{s.label}</dt>
                        <dd className="font-semibold text-[#292B29] text-end">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      navigate('signup', { plan: plan.id });
                    }}
                    className={`mt-5 btn btn-sm w-full ${
                      plan.recommended ? 'btn-primary' : 'btn-ghost'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {infoModal === 'privacy' && (
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#292B29]">
            {t.modals.privacyBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}

        {infoModal === 'terms' && (
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#292B29]">
            {t.modals.termsBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}

        {infoModal === 'support' && (
          <div className="mt-6 space-y-5">
            <div className="bg-white border border-[#E6E0D5] p-4 flex flex-wrap justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold text-[#073B40]">{t.modals.supportLead}</p>
                <p className="text-[#5C615C] mt-1">{t.modals.supportHours}</p>
              </div>
              <a
                href={`mailto:${t.modals.supportEmail}`}
                className="font-semibold text-[#8F5A26] underline self-center"
              >
                {t.modals.supportEmail}
              </a>
            </div>
            {sent ? (
              <div className="bg-white border border-[#64816E] p-6 text-[#073B40] font-medium">
                {t.modals.supportSuccess}
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!name.trim() || !contact.trim() || !message.trim()) return;
                  setSent(true);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C615C] mb-1.5">
                      {t.modals.supportFormName}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D6CEBE] text-sm text-[#292B29] focus:outline-none focus:border-[#073B40]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C615C] mb-1.5">
                      {t.modals.supportFormEmail}
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D6CEBE] text-sm text-[#292B29] focus:outline-none focus:border-[#073B40]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C615C] mb-1.5">
                    {t.modals.supportFormMsg}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D6CEBE] text-sm text-[#292B29] focus:outline-none focus:border-[#073B40]"
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  {t.modals.supportSend}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
