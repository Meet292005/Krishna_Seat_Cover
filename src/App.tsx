import React, { useState } from 'react';
import { translations } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroCanvas } from './components/HeroCanvas';
import { CinematicTransition } from './components/CinematicTransition';
import { JacketZipperCanvas } from './components/JacketZipperCanvas';
import { Showcase } from './components/Showcase';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { Services } from './components/Services';
import { About } from './components/About';
import { WhyUs } from './components/WhyUs';
import { FaqSection } from './components/FaqSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { soundManager } from './utils/audio';

export const App: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'gu'>('gu'); // Default to authentic Gujarati or English

  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'gu' : 'en'));
  };

  const handleFloatingWhatsApp = () => {
    soundManager.playHapticClick(650, 0.05);
    const msg = encodeURIComponent(
      language === 'gu'
        ? 'નમસ્તે ક્રિષ્ના સિટકવર, હું વ્હોટ્સએપ દ્વારા સંપર્ક કરી રહ્યો છું.'
        : 'Hello Krishna Seat Cover, I am reaching out regarding your repair and seat cover services.'
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1F1B16] relative selection:bg-[#8B4E24] selection:text-white">
      {/* Adaptive Header Navigation */}
      <Navbar
        language={language}
        onToggleLanguage={toggleLanguage}
        t={t.nav}
      />

      <main>
        {/* SECTION 1 (Cinema Moment): Motorcycle Seat Cover Installation Video */}
        <HeroCanvas
          language={language}
          t={t.hero}
        />

        {/* Warm Daylight Bridge into Restoration */}
        <CinematicTransition language={language} />

        {/* SECTION 2 (Cinema Moment): Jacket Zipper Replacement Video */}
        <JacketZipperCanvas
          language={language}
          t={t.jacketZipper}
        />

        {/* SECTION 3 (Interactive Moment): Craft Hotspot Inspector */}
        <Showcase
          language={language}
          t={t.showcase}
        />

        {/* SECTION 4 (Interactive Moment): Draggable Before / After Comparison */}
        <BeforeAfterSlider
          language={language}
          t={t.interactiveSlider}
        />

        {/* SECTION 5: Our Repair Services */}
        <Services
          language={language}
          t={t.services}
        />

        {/* SECTION 6: About Our Craftsmanship & Heritage */}
        <About
          language={language}
          t={t.about}
        />

        {/* SECTION 7: Why Choose Us */}
        <WhyUs
          language={language}
          t={t.whyUs}
        />

        {/* SECTION 8: Popular Specialties & Interactive FAQ (SEO + Quick Lookup) */}
        <FaqSection language={language} />

        {/* SECTION 9: Shop Information and Contact */}
        <Contact
          language={language}
          t={t.contact}
        />
      </main>

      {/* Grounded Espresso Craft Footer */}
      <Footer
        language={language}
        t={t.footer}
      />

      {/* Floating Instant WhatsApp Button */}
      <aside aria-label="Quick Actions" className="fixed bottom-6 right-6 z-40">
        <button
          onClick={handleFloatingWhatsApp}
          className="px-4 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-[0_8px_24px_rgba(31,27,22,0.18)] active:scale-[0.98] transition-[background-color,transform] duration-150 flex items-center gap-2 border border-white/15"
          aria-label="Direct WhatsApp Contact"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
          <span className="hidden sm:inline text-xs font-medium tracking-normal">
            WhatsApp
          </span>
        </button>
      </aside>
    </div>
  );
};

export default App;
