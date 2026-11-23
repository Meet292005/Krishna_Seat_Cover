import React from 'react';
import { whyChooseData } from '../data/translations';
import { ShieldCheck, BadgePercent, Clock, HeartHandshake, Sparkles } from 'lucide-react';

interface WhyUsProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
  };
}

export const WhyUs: React.FC<WhyUsProps> = ({ language, t }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-[#D89B62]" />;
      case 'BadgePercent':
        return <BadgePercent className="w-8 h-8 text-[#D89B62]" />;
      case 'ClockFast':
        return <Clock className="w-8 h-8 text-[#D89B62]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-8 h-8 text-[#D89B62]" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-[#D89B62]" />;
    }
  };

  return (
    <section id="why-us" className="relative py-28 md:py-36 bg-[#080706] overflow-hidden">
      {/* Subtle Warm Lighting */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#9E5E32]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 mb-4 shadow-xl shadow-black/50">
            <Sparkles className="w-3.5 h-3.5 text-[#D89B62]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E5D4] uppercase">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A89C91] leading-relaxed max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseData.map((item, idx) => {
            const title = language === 'gu' ? item.titleGu : item.titleEn;
            const desc = language === 'gu' ? item.descGu : item.descEn;

            return (
              <div
                key={item.id}
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-[#120E0C] to-[#0D0A09] border border-[#C58A55]/25 hover:border-[#D89B62]/65 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-2xl hover:shadow-[0_25px_50px_rgba(0,0,0,0.95),0_0_30px_rgba(197,138,85,0.22)] hover:-translate-y-1.5"
              >
                {/* Background Ambient Corner Glow */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#9E5E32]/15 rounded-full blur-2xl group-hover:bg-[#D89B62]/30 transition-all duration-500" />

                <div>
                  {/* Icon & Index Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-black/70 border border-[#C58A55]/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
                      {getIcon(item.iconName)}
                    </div>
                    <span className="font-mono text-xs font-bold text-[#A89C91]/40 group-hover:text-[#D89B62] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Gujarati Headline always highlighted */}
                  <div className="mt-6">
                    <div className="text-xs font-semibold text-[#D89B62] tracking-wide mb-1">
                      {item.titleGu}
                    </div>
                    <h3 className="text-lg font-bold text-white font-display group-hover:text-[#F3E5D4] transition-colors">
                      {title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-xs sm:text-sm text-[#A89C91] leading-relaxed">
                    {desc}
                  </p>
                </div>

                {/* Bottom subtle indicator line */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62] group-hover:w-6 transition-all duration-300" />
                  <span className="text-[11px] font-mono text-[#A89C91] uppercase tracking-widest">
                    {language === 'gu' ? 'વિશ્વાસપાત્ર સેવા' : 'Certified Standard'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
