import React from 'react';
import { Award, CheckCircle2, Scissors } from 'lucide-react';

interface AboutProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
    description: string;
    storyParagraph1: string;
    storyParagraph2: string;
    motto?: string;
    mottoSub?: string;
    stats: Array<{ value: string; label: string }>;
    values: Array<{ title: string; desc: string }>;
  };
}

export const About: React.FC<AboutProps> = ({ language, t }) => {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-[#EFE9DF] border-y border-[#1F1B16]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
            <span className="w-5 h-px bg-[#8B4E24]" />
            <span>{t.tag}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1B16] tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#8B4E24] font-medium leading-relaxed">
            {t.subheading}
          </p>

          <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Core Stats Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {t.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
            >
              <div className="text-2xl sm:text-3xl font-semibold text-[#1F1B16] font-display tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-[#5E554A]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Story & Craft Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Story, Motto & Craft Pillars */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_3px_rgba(31,27,22,0.05)]">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1B16] font-display flex items-center gap-2.5">
                <Scissors className="w-5 h-5 text-[#8B4E24]" strokeWidth={1.5} />
                <span>
                  {language === 'gu'
                    ? '૧૫+ વર્ષનો અનુભવ અને પાકી સિલાઈ કામગીરી'
                    : 'Years of Reliable Stitching & Repair Work'}
                </span>
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#5E554A] leading-relaxed">
                {t.storyParagraph1}
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed">
                {t.storyParagraph2}
              </p>

              {/* Brand Motto Callout */}
              <div className="mt-6 p-4 rounded-xl bg-[#FDFBF7] border border-[#8B4E24]/25 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#8B4E24] flex items-center justify-center shrink-0 text-white">
                  <Award className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#1F1B16]">
                    {t.motto ? `"${t.motto}"` : (language === 'gu' ? '"રિપેરિંગ સારું બચત પણ ભરપૂર"' : '"Superior Repairing, Maximum Savings"')}
                  </div>
                  <div className="text-xs sm:text-sm text-[#5E554A] mt-1 leading-relaxed">
                    {t.mottoSub || (language === 'gu'
                      ? 'નવી વસ્તુ ખરીદવા કરતાં ઉત્તમ રિપેરિંગ કરાવીને પૈસા બચાવો અને તમારી પ્રિય વસ્તુને નવું જીવન આપો.'
                      : 'Save money and give your favorite gear a durable second life with expert craftsmanship.')}
                  </div>
                </div>
              </div>

              {/* 3 Craft Pillars */}
              <div className="mt-6 pt-6 seam-divider space-y-4">
                {t.values.map((val, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#EFE9DF] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8B4E24]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#1F1B16]">
                        {val.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#5E554A] mt-0.5 leading-relaxed">
                        {val.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Real Workshop Craft Photos */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-[#1F1B16]/10 bg-[#FFFFFF] shadow-[0_1px_3px_rgba(31,27,22,0.05)]">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/frames/ezgif-frame-001.jpg"
                  alt="Brown Vintage Diamond-Quilted Seat Cover"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-[#8B4E24]">
                  {language === 'gu' ? 'ઓરિજિનલ વર્કશોપ સેટિંગ' : 'Original Workshop Setting'}
                </div>
                <h4 className="mt-1 text-base font-semibold text-[#1F1B16] font-display">
                  {language === 'gu'
                    ? 'વિન્ટેજ બ્રાઉન ડાયમંડ સીટ કવર'
                    : 'Vintage Brown Diamond Saddle'}
                </h4>
                <p className="text-xs text-[#5E554A] mt-1 leading-relaxed">
                  {language === 'gu'
                    ? 'હાથેથી ગૂંથેલી ડબલ સિલાઈ અને ભારે નાયલોન થ્રેડ'
                    : 'Handcrafted double diamond seams with UV-proof tensile threading'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#1F1B16]/10 bg-[#FFFFFF] shadow-[0_1px_3px_rgba(31,27,22,0.05)]">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/frames/ezgif-frame-300.jpg"
                  alt="Installed Seat Cover on Hero Splendor"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-[#8B4E24]">
                  {language === 'gu' ? 'હીરો સ્પ્લેન્ડર પર ફિટિંગ' : 'Fitted On Hero Splendor'}
                </div>
                <h4 className="mt-1 text-base font-semibold text-[#1F1B16] font-display">
                  {language === 'gu' ? 'ફિટિંગ પછીનો તૈયાર લૂક' : 'Clean, Wrinkle-Free Final Fit'}
                </h4>
                <p className="text-xs text-[#5E554A] mt-1 leading-relaxed">
                  {language === 'gu'
                    ? 'કોઈ કરચલી વગર પરફેક્ટ મોલ્ડ ફિટિંગ'
                    : 'Zero-wrinkle contour fitting engineered for daily road conditions'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
