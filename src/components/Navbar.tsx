import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MessageCircle, 
  Globe, 
  ChevronRight 
} from 'lucide-react';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  language: 'en' | 'gu';
  onToggleLanguage: () => void;
  t: {
    brandName: string;
    brandSubtitle: string;
    home: string;
    zipper: string;
    about: string;
    services: string;
    showcase: string;
    whyUs: string;
    contact: string;
    whatsappBtn: string;
    languageSwitch: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({ language, onToggleLanguage, t }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Update on scroll & intersection observer for active section spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active section detection
      const sections = ['home', 'jacket-zipper', 'services', 'about', 'why-us', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'jacket-zipper', label: t.zipper },
    { id: 'services', label: t.services },
    { id: 'about', label: t.about },
    { id: 'why-us', label: t.whyUs },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (id: string) => {
    soundManager.playHapticClick(450, 0.03);
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    soundManager.playHapticClick(650, 0.05);
    const msg = encodeURIComponent(
      language === 'gu'
        ? 'નમસ્તે ક્રિષ્ના સિટકવર, હું વ્હોટ્સએપ દ્વારા સંપર્ક કરી રહ્યો છું.'
        : 'Hello Krishna Seat Cover, I am contacting you regarding your services.'
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#080706]/90 backdrop-blur-md border-b border-[#C58A55]/20 py-3.5 shadow-2xl shadow-black/90'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#9E5E32] to-[#542E15] border border-[#D89B62]/40 flex items-center justify-center font-display font-black text-white text-base shadow-lg shadow-black/60 group-hover:scale-105 transition-transform">
            K
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-wider text-white font-display group-hover:text-[#F3E5D4] transition-colors">
                {t.brandName}
              </span>
              <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#9E5E32]/25 text-[#D89B62] border border-[#C58A55]/30 font-mono">
                ESTD
              </span>
            </div>
            <div className="text-[11px] font-medium text-[#A89C91] tracking-tight">
              {t.brandSubtitle}
            </div>
          </div>
        </button>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-[#120E0C]/80 border border-[#C58A55]/20 backdrop-blur-md shadow-lg">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 relative ${
                  isActive
                    ? 'text-white bg-[#9E5E32]/40 border border-[#D89B62]/50 shadow-sm'
                    : 'text-[#A89C91] hover:text-[#F3E5D4] hover:bg-white/5'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D89B62]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switch + WhatsApp */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => {
              soundManager.playHapticClick(520, 0.04);
              onToggleLanguage();
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 hover:bg-[#1A1411] border border-[#C58A55]/30 hover:border-[#D89B62] text-[#F3E5D4] hover:text-white text-xs font-medium tracking-wide transition-all flex items-center gap-1.5 shadow-sm"
            title="Switch Language / ભાષા બદલો"
          >
            <Globe className="w-3.5 h-3.5 text-[#D89B62]" />
            <span>{t.languageSwitch}</span>
          </button>

          {/* WhatsApp Action Button */}
          <button
            onClick={handleWhatsAppClick}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] hover:shadow-[0_0_20px_rgba(216,155,98,0.4)] text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-md flex items-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>{t.whatsappBtn}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleLanguage}
            className="p-2 rounded-lg bg-[#120E0C] border border-[#C58A55]/25 text-xs text-[#F3E5D4]"
            aria-label="Language"
          >
            {language === 'en' ? 'GU' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#120E0C] border border-[#C58A55]/30 text-[#F3E5D4] hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#080706]/98 border-b border-[#C58A55]/30 backdrop-blur-2xl px-6 py-6 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-3 px-4 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#9E5E32]/35 text-white border border-[#D89B62]/45'
                    : 'text-[#A89C91] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#D89B62]" />
              </button>
            ))}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.whatsappBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
