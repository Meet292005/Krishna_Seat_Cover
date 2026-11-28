import React from 'react';
import { Award, Shield, Clock, Heart, CheckCircle2, Sparkles, Scissors, Layers } from 'lucide-react';
import { soundManager } from '../utils/audio';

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
    <section id="about" className="relative py-28 md:py-36 bg-[#090807] overflow-hidden">
      {/* Background Subtle Ambient Lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#8B542F]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#B77A4C]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#15110F] border border-[#8B542F]/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B77A4C]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D7C3] uppercase">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#B77A4C] font-medium leading-relaxed">
            {t.subheading}
          </p>

          <p className="mt-4 text-sm sm:text-base text-[#A69B90] leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Core Stats Row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {t.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#15110F]/60 border border-[#8B542F]/20 backdrop-blur-sm relative overflow-hidden group hover:border-[#B77A4C]/50 transition-all duration-300"
            >
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#8B542F]/10 rounded-full blur-xl group-hover:bg-[#B77A4C]/20 transition-all" />
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-[#A69B90] tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Narrative & Craftsmanship Feature Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Atmospheric Story & Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#15110F] to-[#1C1714] border border-[#8B542F]/30 shadow-2xl relative overflow-hidden">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display flex items-center gap-2.5">
                <Scissors className="w-5 h-5 text-[#B77A4C]" />
                <span>
                  {language === 'gu'
                    ? 'સિલાઈ અને મરામતની વર્ષો જૂની પરંપરા'
                    : 'The Tradition of Enduring Stitchcraft'}
                </span>
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#A69B90] leading-relaxed">
                {t.storyParagraph1}
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#A69B90] leading-relaxed">
                {t.storyParagraph2}
              </p>

              {/* Brand Motto Banner */}
              <div className="mt-6 p-4 rounded-2xl bg-[#0C0A09] border border-[#8B542F]/40 flex items-start gap-3.5 shadow-lg">
                <div className="w-9 h-9 rounded-xl bg-[#8B542F]/30 border border-[#B77A4C]/50 flex items-center justify-center shrink-0 text-[#B77A4C] font-bold text-sm">
                  ★
                </div>
                <div>
                  <div className="text-sm font-bold text-[#E8D7C3] tracking-wide">
                    {t.motto ? `"${t.motto}"` : (language === 'gu' ? '"રિપેરિંગ સારું બચત પણ ભરપૂર"' : '"Superior Repairing, Maximum Savings"')}
                  </div>
                  <div className="text-xs text-[#A69B90] mt-1 leading-relaxed">
                    {t.mottoSub || (language === 'gu'
                      ? 'નવી વસ્તુ ખરીદવા કરતાં ઉત્તમ રિપેરિંગ કરાવીને પૈસા બચાવો અને તમારી પ્રિય વસ્તુને નવું જીવન આપો.'
                      : 'Why replace when you can restore? Save money and give your favorite gear a durable second life with expert craftsmanship.')}
                  </div>
                </div>
              </div>

              {/* 3 Pillars List */}
              <div className="mt-8 space-y-4 pt-6 border-t border-white/5">
                {t.values.map((val, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-[#8B542F]/30 border border-[#B77A4C]/40 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B77A4C]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white tracking-wide">
                        {val.title}
                      </div>
                      <div className="text-xs text-[#A69B90] mt-0.5 leading-normal">
                        {val.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Tactile Leather & Workshop Visual Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Leather Close-Up Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#8B542F]/40 shadow-2xl group">
              <img
                src="/frames/ezgif-frame-001.jpg"
                alt="Brown Vintage Diamond-Quilted Seat Cover"
                className="w-full h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B77A4C] bg-black/60 px-2.5 py-1 rounded-md border border-white/10">
                  {language === 'gu' ? 'ઓરિજિનલ વર્કશોપ સેટિંગ' : 'Original Workshop Setting'}
                </span>
                <h4 className="mt-2 text-lg font-bold text-white font-display">
                  {language === 'gu'
                    ? 'વિન્ટેજ બ્રાઉન ડાયમંડ સીટ કવર'
                    : 'Vintage Brown Diamond Saddle'}
                </h4>
                <p className="text-xs text-[#A69B90] mt-1">
                  {language === 'gu'
                    ? 'હાથેથી ગૂંથેલી ડબલ સિલાઈ અને ભારે નાયલોન થ્રેડ'
                    : 'Handcrafted double diamond seams with UV-proof tensile threading'}
                </p>
              </div>
            </div>

            {/* Installed Motorcycle Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#8B542F]/40 shadow-2xl group">
              <img
                src="/frames/ezgif-frame-300.jpg"
                alt="Installed Seat Cover on Hero Splendor"
                className="w-full h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B77A4C] bg-black/60 px-2.5 py-1 rounded-md border border-white/10">
                  {language === 'gu' ? 'હીરો સ્પ્લેન્ડર પર ફિટિંગ' : 'Fitted On Hero Splendor'}
                </span>
                <h4 className="mt-2 text-lg font-bold text-white font-display">
                  {language === 'gu' ? 'પરફેક્ટ અને રોયલ લૂક' : 'The Royal Masterpiece Finish'}
                </h4>
                <p className="text-xs text-[#A69B90] mt-1">
                  {language === 'gu'
                    ? 'કોઈ કરચલી વગર પરફેક્ટ મોલ્ડ ફિટિંગ'
                    : 'Zero-wrinkle contour fitting engineered for all road conditions'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
