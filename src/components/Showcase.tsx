import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Eye } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface ShowcaseProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
    features: Array<{ title: string; desc: string }>;
    cta: string;
    specCardTitle: string;
    specCardSubtitle: string;
  };
}

export const Showcase: React.FC<ShowcaseProps> = ({ language, t }) => {
  const [activeFrameMode, setActiveFrameMode] = useState<'fitted' | 'floating' | 'wall'>('fitted');
  const [activeHotspot, setActiveHotspot] = useState<number>(0);

  const framePreviews = {
    fitted: {
      url: '/frames/ezgif-frame-285.jpg',
      labelEn: 'Final Motorcycle Installation',
      labelGu: 'ફિટિંગ પછીનો તૈયાર લૂક',
      descEn: 'Hero Splendor fitted cleanly with vintage brown diamond-quilted leatherette.',
      descGu: 'બ્રાઉન ડાયમંડ સીટ કવર સાથે તૈયાર થયેલ હીરો સ્પ્લેન્ડર.',
    },
    floating: {
      url: '/frames/ezgif-frame-140.jpg',
      labelEn: 'Seat Contour Alignment',
      labelGu: 'સીટનું ચોક્કસ અલાઈનમેન્ટ',
      descEn: 'Shaped and aligned carefully to match the motorcycle saddle frame.',
      descGu: 'હીરો સ્પ્લેન્ડરની સીટ મુજબ ચોક્કસ ગોઠવણી અને માપ.',
    },
    wall: {
      url: '/frames/ezgif-frame-030.jpg',
      labelEn: 'Stitched Seat Cover',
      labelGu: 'સીવેલું તૈયાર સીટ કવર',
      descEn: 'Hand-stitched brown diamond quilted leatherette prepared before mounting.',
      descGu: 'ફિટિંગ પહેલાં મજબૂત નાયલોન દોરાથી તૈયાર કરેલ ડાયમંડ સીટ કવર.',
    },
  };

  const hotspots = [
    {
      x: 35,
      y: 42,
      titleEn: 'Hand-Stitched Diamond Quilt',
      titleGu: 'હાથેથી ગૂંથેલ ડાયમંડ સિલાઈ',
      descEn: 'Double-row high-tensile nylon stitching that withstands years of daily road friction.',
      descGu: 'ડબલ રો હાઈ-ટેન્સાઈલ નાયલોન દોરો જે વર્ષોના ઘસારા સામે ટકે છે.',
    },
    {
      x: 55,
      y: 50,
      titleEn: 'Dual-Layer Ergonomic Foam',
      titleGu: 'ડબલ-લેયર આરામદાયક ફોમ',
      descEn: 'High-density memory cushioning absorbing road vibrations during bumpy commutes.',
      descGu: 'ખાસ મેમરી ફોમ જે ખાડા-ટેકરા વાળા રસ્તામાં કમરને આરામ આપે છે.',
    },
    {
      x: 75,
      y: 58,
      titleEn: 'Underside Heavy Tension Webbing',
      titleGu: 'નીચેની મજબૂત ટેન્શન પટ્ટીઓ',
      descEn: 'Rust-proof anchors ensuring the seat cover stays tight without shifting or wrinkles.',
      descGu: 'કાટ ન લાગે તેવી ફિટિંગ પટ્ટીઓ જેથી કવર ક્યારેય લૂઝ ન પડે.',
    },
  ];

  const handleHotspotClick = (index: number) => {
    soundManager.playHapticClick(620, 0.05);
    setActiveHotspot(index);
  };

  const handleExploreClick = () => {
    soundManager.playHapticClick(500, 0.04);
    const elem = document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeSpot = hotspots[activeHotspot];

  return (
    <section id="showcase" className="relative py-20 md:py-28 bg-[#F7F4EE] border-b border-[#1F1B16]/10">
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

          <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Interactive View Selector Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {(['fitted', 'floating', 'wall'] as const).map((mode) => {
            const isSelected = activeFrameMode === mode;
            return (
              <button
                key={mode}
                onClick={() => {
                  soundManager.playHapticClick(520, 0.04);
                  setActiveFrameMode(mode);
                }}
                className={`h-10 px-4 rounded-lg text-xs font-medium transition-[background-color,color,border-color] duration-150 flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-[#8B4E24] text-white border-[#8B4E24]'
                    : 'bg-[#FFFFFF] text-[#5E554A] border-[#1F1B16]/10 hover:text-[#1F1B16] hover:border-[#1F1B16]/25'
                }`}
              >
                <Eye className="w-4 h-4" strokeWidth={1.5} />
                <span>{language === 'gu' ? framePreviews[mode].labelGu : framePreviews[mode].labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Stage */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 16:9 Interactive Craft Viewer */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#1F1B16]/10 bg-[#12110F] shadow-[0_8px_24px_rgba(31,27,22,0.08)]">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={framePreviews[activeFrameMode].url}
                alt="Motorcycle Seat Cover Craftsmanship"
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12110F]/80 via-transparent to-[#12110F]/20 pointer-events-none" />

              {/* Clickable Craft Hotspots 1-3 */}
              {hotspots.map((hs, idx) => {
                const isCurrent = activeHotspot === idx;
                return (
                  <div
                    key={idx}
                    style={{ top: `${hs.y}%`, left: `${hs.x}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <button
                      onClick={() => handleHotspotClick(idx)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-semibold tabular-nums transition-[background-color,transform,border-color] duration-150 ${
                        isCurrent
                          ? 'bg-[#8B4E24] border-white text-white scale-110'
                          : 'bg-[#1F1B16]/85 border-white/80 text-white hover:bg-[#8B4E24]'
                      }`}
                      aria-label={`Inspect hotspot ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  </div>
                );
              })}

              {/* Caption Strip inside Image */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                <div className="bg-[#12110F]/85 text-[#EFE9DE] px-3 py-1.5 rounded-lg border border-white/10">
                  {language === 'gu' ? framePreviews[activeFrameMode].descGu : framePreviews[activeFrameMode].descEn}
                </div>
                <div className="hidden sm:block text-xs text-[#EFE9DE] bg-[#12110F]/85 px-3 py-1.5 rounded-lg border border-white/10">
                  {language === 'gu' ? 'વિગતો જોવા ૧-૩ પર ક્લિક કરો' : 'Tap pins 1–3 to inspect'}
                </div>
              </div>
            </div>

            {/* Active Hotspot Inspector Bar */}
            <div className="p-4 sm:p-5 bg-[#FDFBF7] border-t border-[#1F1B16]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-md bg-[#8B4E24] text-white text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                  0{activeHotspot + 1}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#1F1B16] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8B4E24] shrink-0" strokeWidth={1.5} />
                    <span>{language === 'gu' ? activeSpot.titleGu : activeSpot.titleEn}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5E554A] mt-0.5 leading-relaxed">
                    {language === 'gu' ? activeSpot.descGu : activeSpot.descEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {hotspots.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleHotspotClick(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium tabular-nums border transition-colors duration-150 ${
                      activeHotspot === idx
                        ? 'bg-[#8B4E24] text-white border-[#8B4E24]'
                        : 'bg-[#EFE9DF] text-[#5E554A] border-[#1F1B16]/10 hover:text-[#1F1B16]'
                    }`}
                  >
                    #{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Technical Features Breakdown Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_3px_rgba(31,27,22,0.06)]">
              <div className="text-xs font-medium text-[#8B4E24]">
                {t.specCardSubtitle}
              </div>
              <h3 className="text-xl font-semibold text-[#1F1B16] font-display mt-1">
                {t.specCardTitle}
              </h3>

              <div className="mt-5 space-y-4">
                {t.features.map((feat, fIdx) => (
                  <div key={fIdx} className="space-y-1 pb-3 seam-divider first:border-t-0 first:pt-0 pt-3">
                    <div className="text-sm font-semibold text-[#1F1B16]">
                      {feat.title}
                    </div>
                    <p className="text-xs text-[#5E554A] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#1F1B16]/10">
                <button
                  onClick={handleExploreClick}
                  className="w-full h-11 px-4 rounded-lg bg-[#1F1B16] hover:bg-[#8B4E24] active:scale-[0.98] text-white text-xs sm:text-sm font-medium transition-[background-color,transform] duration-150 flex items-center justify-center gap-2"
                >
                  <span>{t.cta}</span>
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
