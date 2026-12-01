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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);

      const sections = ['home', 'jacket-zipper', 'showcase', 'services', 'about', 'why-us', 'contact'];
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
    { id: 'showcase', label: t.showcase },
    { id: 'services', label: t.services },
    { id: 'about', label: t.about },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
        isScrolled
          ? 'bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#1F1B16]/10 py-3 shadow-[0_1px_2px_rgba(31,27,22,0.06)]'
          : 'bg-[#12110F]/70 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-[#8B4E24] flex items-center justify-center font-display font-semibold text-white text-base">
            K
          </div>
          <div>
            <div
              className={`font-semibold text-base tracking-tight font-display transition-colors duration-150 ${
                isScrolled ? 'text-[#1F1B16]' : 'text-[#EFE9DE]'
              }`}
            >
              {t.brandName}
            </div>
            <div
              className={`text-xs transition-colors duration-150 ${
                isScrolled ? 'text-[#7B7266]' : 'text-[#AAA398]'
              }`}
            >
              {t.brandSubtitle}
            </div>
          </div>
        </button>

        {/* Center Desktop Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-1 px-2 py-1 rounded-xl border transition-colors duration-300 ${
            isScrolled
              ? 'bg-[#EFE9DF]/70 border-[#1F1B16]/10'
              : 'bg-[#1C1A18]/80 border-white/10'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-[background-color,color] duration-150 ${
                  isActive
                    ? isScrolled
                      ? 'bg-[#FFFFFF] text-[#1F1B16] shadow-[0_1px_2px_rgba(31,27,22,0.06)]'
                      : 'bg-[#262421] text-[#EFE9DE]'
                    : isScrolled
                    ? 'text-[#5E554A] hover:text-[#1F1B16]'
                    : 'text-[#AAA398] hover:text-[#EFE9DE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switch + WhatsApp */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              soundManager.playHapticClick(520, 0.04);
              onToggleLanguage();
            }}
            className={`px-3 py-2 rounded-lg border text-xs font-medium transition-[background-color,border-color,color] duration-150 flex items-center gap-2 ${
              isScrolled
                ? 'bg-[#EFE9DF] hover:bg-[#E7DFD2] border-[#1F1B16]/10 text-[#1F1B16]'
                : 'bg-[#1C1A18] hover:bg-[#262421] border-white/15 text-[#EFE9DE]'
            }`}
            title="Switch Language / ભાષા બદલો"
          >
            <Globe className={`w-4 h-4 ${isScrolled ? 'text-[#8B4E24]' : 'text-[#D89B62]'}`} strokeWidth={1.5} />
            <span>{t.languageSwitch}</span>
          </button>

          <button
            onClick={handleWhatsAppClick}
            className="px-4 py-2 rounded-lg bg-[#8B4E24] hover:bg-[#6E3D1B] active:scale-[0.98] text-white text-xs font-medium transition-[background-color,transform] duration-150 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>{t.whatsappBtn}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleLanguage}
            className={`px-2.5 py-2 rounded-lg border text-xs font-medium ${
              isScrolled
                ? 'bg-[#EFE9DF] border-[#1F1B16]/10 text-[#1F1B16]'
                : 'bg-[#1C1A18] border-white/15 text-[#EFE9DE]'
            }`}
            aria-label="Language"
          >
            {language === 'en' ? 'GU' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg border ${
              isScrolled
                ? 'bg-[#EFE9DF] border-[#1F1B16]/10 text-[#1F1B16]'
                : 'bg-[#1C1A18] border-white/15 text-[#EFE9DE]'
            }`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b px-6 py-4 ${
            isScrolled
              ? 'bg-[#FDFBF7] border-[#1F1B16]/10'
              : 'bg-[#12110F] border-white/10'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium flex items-center justify-between transition-colors duration-150 ${
                    isActive
                      ? isScrolled
                        ? 'bg-[#EFE9DF] text-[#1F1B16]'
                        : 'bg-[#262421] text-[#EFE9DE]'
                      : isScrolled
                      ? 'text-[#5E554A] hover:text-[#1F1B16]'
                      : 'text-[#AAA398] hover:text-[#EFE9DE]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isScrolled ? 'text-[#8B4E24]' : 'text-[#D89B62]'}`} strokeWidth={1.5} />
                </button>
              );
            })}

            <div className="pt-3 mt-2 seam-divider">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-2.5 px-4 rounded-lg bg-[#8B4E24] hover:bg-[#6E3D1B] text-white text-sm font-medium flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>{t.whatsappBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
