import Footer from '../../components/layout/Footer';
import HeroSection from '../../components/home/HeroSection';
import StatsBar from '../../components/home/StatsBar';
import SportsSection from '../../components/home/SportsSection';
import ArenaSection from '../../components/home/ArenaSection';
import CourtSection from '../../components/home/CourtSection';
import EventsSection from '../../components/home/EventsSection';
import CommunitySection from '../../components/home/CommunitySection';
import LocationSection from '../../components/home/LocationSection';
import FinalCTA from '../../components/home/FinalCTA';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import './Home.css';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1);
      const section = document.getElementById(sectionId);

      section?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  return (
    <div className="home-page">
      <main>
        <HeroSection />
        <StatsBar />
        <SportsSection />
        <ArenaSection />
        <CourtSection />
        <EventsSection />
        <CommunitySection />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
