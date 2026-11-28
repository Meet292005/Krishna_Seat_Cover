import React, { useState } from 'react';
import { translations } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroCanvas } from './components/HeroCanvas';
import { CinematicTransition } from './components/CinematicTransition';
import { JacketZipperCanvas } from './components/JacketZipperCanvas';
import { Services } from './components/Services';
import { About } from './components/About';
import { WhyUs } from './components/WhyUs';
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
    <div className="min-h-screen bg-[#080706] text-[#E5D5C5] relative selection:bg-[#9E5E32] selection:text-white">
      {/* Fixed Glassmorphism Navbar */}
      <Navbar
        language={language}
        onToggleLanguage={toggleLanguage}
        t={t.nav}
      />

      <main>
        {/* SECTION 1: Motorcycle Seat Cover Installation Animation */}
        <HeroCanvas
          language={language}
          t={t.hero}
        />

        {/* Short Cinematic Transition with Dark Background */}
        <CinematicTransition language={language} />

        {/* SECTION 2: Jacket Zipper Replacement Animation */}
        <JacketZipperCanvas
          language={language}
          t={t.jacketZipper}
        />

        {/* SECTION 3: Our Repair Services */}
        <Services
          language={language}
          t={t.services}
        />

        {/* SECTION 4: About Our Craftsmanship & Heritage */}
        <About
          language={language}
          t={t.about}
        />

        {/* SECTION 5: Why Choose Us */}
        <WhyUs
          language={language}
          t={t.whyUs}
        />

        {/* SECTION 6: Shop Information and Contact */}
        <Contact
          language={language}
          t={t.contact}
        />
      </main>

      {/* Footer */}
      <Footer
        language={language}
        t={t.footer}
      />

      {/* Floating Instant WhatsApp Button with Ripple Glow */}
      <aside aria-label="Quick Actions" className="fixed bottom-6 right-6 z-40">
        <button
          onClick={handleFloatingWhatsApp}
          className="relative group p-4 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
          aria-label="Direct WhatsApp Contact"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-25 pointer-events-none" />
          <MessageCircle className="w-6 h-6 fill-current" />
          <span className="hidden group-hover:inline-block ml-2 text-xs font-bold tracking-wide transition-all duration-300 whitespace-nowrap pr-1">
            {language === 'gu' ? 'વાત કરો' : 'Chat with Us'}
          </span>
        </button>
      </aside>
    </div>
  );
};

export default App;
