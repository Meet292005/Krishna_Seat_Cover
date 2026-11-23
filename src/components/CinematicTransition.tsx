import React from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';

interface CinematicTransitionProps {
  language: 'en' | 'gu';
}

export const CinematicTransition: React.FC<CinematicTransitionProps> = ({ language }) => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#080706] overflow-hidden flex flex-col items-center justify-center border-y border-[#C58A55]/20">
      {/* Cinematic subtle warm amber glow in center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-[#9E5E32]/12 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative vertical stitch bridge */}
      <div className="flex flex-col items-center gap-2 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62]" />
        <span className="w-px h-8 bg-gradient-to-b from-[#D89B62] to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        {/* Cinematic Chapter Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 mb-4 shadow-xl shadow-black/50">
          <Sparkles className="w-3.5 h-3.5 text-[#D89B62]" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] text-[#F3E5D4] uppercase">
            {language === 'gu'
              ? 'પ્રકરણ ૦૨ • રિપેરિંગ અને પુનર્જીવન'
              : 'CHAPTER 02 • THE ART OF RESTORATION'}
          </span>
        </div>

        {/* Transition Headline */}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
          {language === 'gu'
            ? 'સવારીથી આગળ, અસલી કારીગરી.'
            : 'Beyond the Saddle. Into Garment Mastery.'}
        </h3>

        {/* Transition Subtitle */}
        <p className="mt-3 text-xs sm:text-sm text-[#A89C91] max-w-xl mx-auto leading-relaxed">
          {language === 'gu'
            ? 'મોટરસાઇકલ સીટની જેમ જ તમારા મનપસંદ લેધર જેકેટ અને કપડાં માટે પણ વિશ્વસનીય અને ટકાઉ રિપેરિંગ.'
            : 'Applying the same rigorous leathercraft and heavy-duty precision to restore your treasured jackets.'}
        </p>

        {/* Scroll Prompt */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#D89B62] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62] animate-ping" />
          <span>{language === 'gu' ? 'જેકેટ રિપેરિંગ જોવા નીચે સ્ક્રોલ કરો' : 'Scroll to Enter Jacket Zipper Repair'}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#D89B62]" />
        </div>
      </div>
    </section>
  );
};
