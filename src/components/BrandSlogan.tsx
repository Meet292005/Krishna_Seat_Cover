import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface BrandSloganProps {
  language: 'en' | 'gu';
  t: {
    gujaratiHeadline: string;
    englishHeadline: string;
    description: string;
    cta: string;
  };
}

export const BrandSlogan: React.FC<BrandSloganProps> = ({ language, t }) => {
  const handleCtaClick = () => {
    soundManager.playHapticClick(650, 0.05);
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] py-24 flex items-center justify-center bg-gradient-to-b from-[#090807] via-[#15110F] to-[#090807] overflow-hidden">
      {/* Central Cinematic Light Flare & Beam */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#8B542F]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(183,122,76,0.12)_0%,_transparent_70%)] pointer-events-none" />

      {/* Decorative Leather Stitches Lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B542F]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8B542F]/40 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#15110F]/80 border border-[#8B542F]/40 mb-8 backdrop-blur-md shadow-xl">
          <Sparkles className="w-3.5 h-3.5 text-[#B77A4C]" />
          <span className="text-[11px] font-semibold tracking-[0.25em] text-[#E8D7C3] uppercase">
            {language === 'gu' ? 'અમારો મૂળ મંત્ર' : 'THE KRISHNA PROMISE'}
          </span>
        </div>

        {/* Large Elegant Gujarati Headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#E8D7C3] via-[#B77A4C] to-[#E8D7C3] tracking-normal leading-[1.2] font-gujarati drop-shadow-2xl">
          "{t.gujaratiHeadline}"
        </h2>

        {/* English Supporting Line */}
        <p className="mt-6 text-xl sm:text-2xl md:text-3xl font-bold tracking-wider text-white/90 font-display uppercase">
          {t.englishHeadline}
        </p>

        {/* Descriptive Narrative */}
        <p className="mt-6 text-sm sm:text-base text-[#A69B90] max-w-xl mx-auto leading-relaxed">
          {t.description}
        </p>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleCtaClick}
            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B542F] to-[#B77A4C] hover:from-[#9D5F35] hover:to-[#C68555] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(183,122,76,0.35)] hover:shadow-[0_0_45px_rgba(183,122,76,0.6)] hover:scale-[1.02] flex items-center gap-3"
          >
            <span>{t.cta}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
