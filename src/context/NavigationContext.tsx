import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppView = 'home' | 'login' | 'signup' | 'dashboard';
export type AccountType = 'individual' | 'family';
export type PlanId = 'essential' | 'premium' | 'elite';

interface NavigationContextValue {
  view: AppView;
  selectedPlan: PlanId;
  signupAccountType: AccountType;
  infoModal: 'none' | 'plans' | 'privacy' | 'terms' | 'support';
  setInfoModal: (m: 'none' | 'plans' | 'privacy' | 'terms' | 'support') => void;
  navigate: (view: AppView, opts?: { plan?: PlanId; accountType?: AccountType; section?: string }) => void;
  scrollToSection: (sectionId: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

function parseInitialView(): AppView {
  const hash = window.location.hash;
  if (hash === '#/login') return 'login';
  if (hash === '#/signup' || hash === '#/register') return 'signup';
  if (hash === '#/dashboard') return 'dashboard';
  return 'home';
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<AppView>(parseInitialView);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('premium');
  const [signupAccountType, setSignupAccountType] = useState<AccountType>('family');
  const [infoModal, setInfoModal] = useState<'none' | 'plans' | 'privacy' | 'terms' | 'support'>('none');

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash;
      if (h === '#/login') setView('login');
      else if (h === '#/signup' || h === '#/register') setView('signup');
      else if (h === '#/dashboard') setView('dashboard');
      else if (h === '' || h === '#/' || h === '#top') setView('home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (nextView: AppView, opts?: { plan?: PlanId; accountType?: AccountType; section?: string }) => {
      if (opts?.plan) setSelectedPlan(opts.plan);
      if (opts?.accountType) setSignupAccountType(opts.accountType);
      setView(nextView);

      if (nextView === 'home') {
        window.history.replaceState(null, '', opts?.section ? `#${opts.section}` : '#top');
        if (opts?.section) {
          requestAnimationFrame(() => {
            document.getElementById(opts.section!)?.scrollIntoView({ behavior: 'smooth' });
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        window.location.hash = `#/${nextView}`;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (view !== 'home') {
        setView('home');
        window.history.replaceState(null, '', `#${sectionId}`);
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 40);
        });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [view],
  );

  return (
    <NavigationContext.Provider
      value={{
        view,
        selectedPlan,
        signupAccountType,
        infoModal,
        setInfoModal,
        navigate,
        scrollToSection,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used inside NavigationProvider');
  return ctx;
}
