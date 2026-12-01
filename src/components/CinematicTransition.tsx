import React from 'react';
import { ArrowDown } from 'lucide-react';

interface CinematicTransitionProps {
  language: 'en' | 'gu';
}

export const CinematicTransition: React.FC<CinematicTransitionProps> = ({ language }) => {
  return (
    <section className="relative py-16 md:py-20 bg-[#F7F4EE] border-y border-[#1F1B16]/10">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Eyebrow with stitched signature hairline */}
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
          <span className="w-5 h-px bg-[#8B4E24]" />
          <span>
            {language === 'gu'
              ? 'જેકેટ અને બેગ રિપેરિંગ'
              : 'Jacket & Zipper Care'}
          </span>
          <span className="w-5 h-px bg-[#8B4E24]" />
        </div>

        {/* High-Contrast Espresso Heading */}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#1F1B16] tracking-tight font-display">
          {language === 'gu'
            ? 'સીટ કવર ઉપરાંત, જેકેટ અને બેગનું પાકું રિપેરિંગ'
            : 'The Same Care for Your Jackets & Bags'}
        </h3>

        {/* Readable Umber Subtitle */}
        <p className="mt-3 text-sm sm:text-base text-[#5E554A] max-w-xl mx-auto leading-relaxed">
          {language === 'gu'
            ? 'બાઇક સીટની જેમ જ તમારા લેધર જેકેટ, સ્કૂલ બેગ અને ટ્રોલી સૂટકેસની ચેઇન પણ મજબૂત રીતે બદલી આપવામાં આવે છે.'
            : 'Just like our custom seat covers, we replace broken metal zippers on leather jackets, winter wear, and bags with clean, durable stitching.'}
        </p>

        {/* Quiet Scroll Indicator */}
        <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#7B7266]">
          <ArrowDown className="w-4 h-4 text-[#8B4E24]" strokeWidth={1.5} />
          <span>
            {language === 'gu'
              ? 'જેકેટ ઝિપ રિપેરિંગ વીડિયો જોવા નીચે સ્ક્રોલ કરો'
              : 'Scroll down for Jacket Zipper Restoration'}
          </span>
        </div>
      </div>
    </section>
  );
};
