import { useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { DashboardPage } from './components/DashboardPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Faq } from './components/Faq';
import { FamilyInvolvement } from './components/FamilyInvolvement';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { InfoModal } from './components/InfoModal';
import { LoginPage } from './components/LoginPage';
import { Matchmaking } from './components/Matchmaking';
import { Membership } from './components/Membership';
import { Privacy } from './components/Privacy';
import { SignupPage } from './components/SignupPage';
import { SuccessStories } from './components/SuccessStories';
import { TrustStrip } from './components/TrustStrip';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useLanguage } from './context/LanguageContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';

function AppShell() {
  const { dir } = useLanguage();
  const { view, navigate } = useNavigation();
  const { authReady, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authReady) return;
    if (view === 'dashboard' && !isAuthenticated) {
      navigate('login');
    } else if ((view === 'login' || view === 'signup') && isAuthenticated) {
      navigate('dashboard');
    }
  }, [authReady, isAuthenticated, navigate, view]);

  return (
    <div className="page" id="top" dir={dir}>
      <AnnouncementBar />
      <Header />
      <main>
        {view === 'home' && (
          <>
            <Hero />
            <TrustStrip />
            <FamilyInvolvement />
            <Matchmaking />
            <HowItWorks />
            <Privacy />
            <Membership />
            <SuccessStories />
            <Faq />
            <FinalCta />
          </>
        )}
        {view === 'login' && <LoginPage />}
        {view === 'signup' && <SignupPage />}
        {view === 'dashboard' && isAuthenticated && <DashboardPage />}
      </main>
      <Footer />
      <InfoModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <NavigationProvider>
          <AppShell />
        </NavigationProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
