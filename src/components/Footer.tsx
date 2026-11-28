import React from 'react';
import { soundManager } from '../utils/audio';

interface FooterProps {
  language: 'en' | 'gu';
  t: {
    blessing1: string;
    blessing2: string;
    brand: string;
    brandGu: string;
    sloganGu: string;
    sloganEn: string;
    timings: string;
    allRights: string;
    madeWith: string;
  };
}

export const Footer: React.FC<FooterProps> = ({ language, t }) => {
  const scrollTo = (id: string) => {
    soundManager.playHapticClick(450, 0.03);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#080706] border-t border-[#C58A55]/20 pt-20 pb-12 overflow-hidden">
      {/* Background warm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-32 bg-[#9E5E32]/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Sacred Blessings */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-bold text-[#D89B62] tracking-widest font-gujarati uppercase">
          <span>॥ {t.blessing2} ॥</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#9E5E32]" />
          <span>॥ {t.blessing1} ॥</span>
        </div>

        {/* Main Shop Name */}
        <div className="mt-8">
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
            {t.brandGu}
          </h3>
          <p className="text-xs sm:text-sm text-[#A89C91] mt-1 font-mono tracking-widest uppercase">
            {t.brand}
          </p>
        </div>

        {/* Brand Slogan */}
        <div className="mt-6">
          <p className="text-lg sm:text-2xl font-bold text-[#F3E5D4] font-gujarati">
            {t.sloganGu}
          </p>
          <p className="text-xs text-[#D89B62] tracking-wider uppercase mt-0.5 font-semibold">
            {t.sloganEn}
          </p>
        </div>

        {/* Navigation Links matching 5-section architecture */}
        <nav className="mt-10 flex flex-wrap justify-center items-center gap-6 text-xs font-medium text-[#A89C91]">
          <button onClick={() => scrollTo('home')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'સીટ કવર' : 'Seat Cover'}
          </button>
          <button onClick={() => scrollTo('jacket-zipper')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'જેકેટ રિપેર' : 'Jacket Repair'}
          </button>
          <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'સેવાઓ' : 'Services'}
          </button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'અમારા વિશે' : 'About'}
          </button>
          <button onClick={() => scrollTo('why-us')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'શા માટે અમે' : 'Why Us'}
          </button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors">
            {language === 'gu' ? 'સંપર્ક' : 'Contact'}
          </button>
        </nav>

        {/* Business Hours & Mobile Numbers */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs text-[#D89B62] font-mono tracking-wide">
          <span>{t.timings}</span>
          <span className="hidden sm:inline text-[#C58A55]/40">•</span>
          <span>WhatsApp / Support: +91 9429****** / +91 9173******</span>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89C91]/60">
          <div>
            © {new Date().getFullYear()} {t.brandGu}. {t.allRights}
          </div>
          <div className="text-[11px]">
            {t.madeWith}
          </div>
        </div>
      </div>
    </footer>
  );
};
