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
    <footer className="relative bg-[#1F1B16] text-[#EFE9DE] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Sacred Blessings */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-medium text-[#D89B62] font-gujarati">
          <span>॥ {t.blessing2} ॥</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62]" />
          <span>॥ {t.blessing1} ॥</span>
        </div>

        {/* Main Shop Name */}
        <div className="mt-6">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#EFE9DE] font-display tracking-tight">
            {t.brandGu}
          </h3>
          <p className="text-xs sm:text-sm text-[#AAA398] mt-1 font-mono">
            {t.brand}
          </p>
        </div>

        {/* Brand Slogan */}
        <div className="mt-5">
          <p className="text-lg sm:text-xl font-medium text-[#EFE9DE] font-gujarati">
            {t.sloganGu}
          </p>
          <p className="text-xs text-[#D89B62] mt-1 font-medium">
            {t.sloganEn}
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="mt-8 flex flex-wrap justify-center items-center gap-6 text-xs font-medium text-[#AAA398]">
          <button onClick={() => scrollTo('home')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'સીટ કવર' : 'Seat Cover'}
          </button>
          <button onClick={() => scrollTo('jacket-zipper')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'જેકેટ રિપેર' : 'Jacket Repair'}
          </button>
          <button onClick={() => scrollTo('showcase')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'કારીગરી' : 'Craftsmanship'}
          </button>
          <button onClick={() => scrollTo('services')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'સેવાઓ' : 'Services'}
          </button>
          <button onClick={() => scrollTo('about')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'અમારા વિશે' : 'About'}
          </button>
          <button onClick={() => scrollTo('why-us')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'શા માટે અમે' : 'Why Us'}
          </button>
          <button onClick={() => scrollTo('contact')} className="hover:text-[#EFE9DE] transition-colors duration-150">
            {language === 'gu' ? 'સંપર્ક' : 'Contact'}
          </button>
        </nav>

        {/* Business Hours, Address & Mobile Numbers */}
        <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-5 text-xs text-[#D89B62] font-mono tabular-nums">
          <span>{t.timings}</span>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>
            {language === 'gu'
              ? 'દીપાલી ચોક, બોરતળાવ બેંક કોલોની રોડ, ભાવનગર 364003'
              : 'Dipali Chowk, Bortalav Bank Colony Road, Bhavnagar 364003'}
          </span>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>WhatsApp / Support: +91 9429****** / +91 9173******</span>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAA398]">
          <div>
            © {new Date().getFullYear()} {t.brandGu}. {t.allRights}
          </div>
          <div>
            {t.madeWith}
          </div>
        </div>
      </div>
    </footer>
  );
};
