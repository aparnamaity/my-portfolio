import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import OpeningIntro from './components/OpeningIntro';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import JourneySection from './components/JourneySection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F9F3E7] text-[#171717]">
        {/* Opening full-screen dark splash revealing cream homepage smoothly */}
        <AnimatePresence>
          {showIntro && <OpeningIntro onComplete={handleIntroComplete} />}
        </AnimatePresence>

        {/* Main site rendered immediately underneath so no blank frame ever flashes */}
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <JourneySection />
          <ProjectsSection />
          <SkillsSection />
          <AchievementsSection />
          <CertificatesSection />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
