import { useState } from 'react';
import AboutSection from './components/AboutSection';
import BackgroundVideos from './components/BackgroundVideos';
import ContactModal from './components/ContactModal';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import ProcessSection from './components/ProcessSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import TestimonialsSection from './components/TestimonialsSection';
import WhySection from './components/WhySection';

function App() {
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = () => setContactOpen(true);

  return (
    <div className="relative min-h-screen bg-transparent" style={{ overflowX: 'clip' }}>
      <BackgroundVideos />

      <div className="relative z-10">
        <HeroSection onContact={openContact} />
        <MarqueeSection />
        <AboutSection onContact={openContact} />
        <ServicesSection />
        <WhySection />
        <ProcessSection />
        <SkillsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection onContact={openContact} />

        <footer className="border-t border-white/10 bg-[#0C0C0C]/40 px-6 py-10 text-center backdrop-blur-md md:px-10">
          <div className="mb-3 flex items-center justify-center gap-2">
            <img
              src="/images/nexa-logo.png"
              alt=""
              className="h-7 w-7 object-contain"
            />
            <span className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA]">
              Nexa Studio
            </span>
          </div>
          <p className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/55">
            © {new Date().getFullYear()} Samuel Kouassi — Web designer & créateur
            digital · Côte d&apos;Ivoire
          </p>
        </footer>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
