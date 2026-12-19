import { AnnouncementBar } from './components/AnnouncementBar';
import { Faq } from './components/Faq';
import { FamilyInvolvement } from './components/FamilyInvolvement';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Matchmaking } from './components/Matchmaking';
import { Membership } from './components/Membership';
import { Privacy } from './components/Privacy';
import { SuccessStories } from './components/SuccessStories';
import { TrustStrip } from './components/TrustStrip';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { dir } = useLanguage();

  return (
    <div className="page" id="top" dir={dir}>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <Matchmaking />
        <FamilyInvolvement />
        <Privacy />
        <Membership />
        <SuccessStories />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
