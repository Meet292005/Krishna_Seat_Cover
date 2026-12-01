import React from 'react';
import { whyChooseData } from '../data/translations';
import { ShieldCheck, BadgePercent, Clock, HeartHandshake } from 'lucide-react';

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
    const props = { className: 'w-5 h-5 text-[#8B4E24]', strokeWidth: 1.5 };
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'BadgePercent':
        return <BadgePercent {...props} />;
      case 'ClockFast':
        return <Clock {...props} />;
      case 'HeartHandshake':
        return <HeartHandshake {...props} />;
      default:
        return <ShieldCheck {...props} />;
    }
  };

  return (
    <section id="why-us" className="relative py-20 md:py-28 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
            <span className="w-5 h-px bg-[#8B4E24]" />
            <span>{t.tag}</span>
            <span className="w-5 h-px bg-[#8B4E24]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1B16] tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseData.map((item, idx) => {
            const title = language === 'gu' ? item.titleGu : item.titleEn;
            const desc = language === 'gu' ? item.descGu : item.descEn;

            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 hover:border-[#8B4E24]/40 transition-colors duration-150 flex flex-col justify-between shadow-[0_1px_3px_rgba(31,27,22,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#EFE9DF] flex items-center justify-center">
                      {getIcon(item.iconName)}
                    </div>
                    <span className="font-mono text-xs font-medium text-[#7B7266] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="text-xs font-medium text-[#8B4E24] mb-1">
                      {item.titleGu}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1F1B16] font-display">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm text-[#5E554A] leading-relaxed">
                    {desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 seam-divider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#8B4E24]" />
                  <span className="text-xs font-medium text-[#7B7266]">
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
