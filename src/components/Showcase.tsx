import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ChevronRight, Eye, ShieldCheck, Layers, Compass } from 'lucide-react';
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
  const [activeFrameMode, setActiveFrameMode] = useState<'wall' | 'floating' | 'fitted'>('fitted');
  const [activeHotspot, setActiveHotspot] = useState<number | null>(0);

  const framePreviews = {
    wall: {
      url: '/frames/ezgif-frame-030.jpg',
      labelEn: 'Workshop Wall Mount',
      labelGu: 'વર્કશોપ વોલ પ્રદર્શન',
      descEn: 'Raw handcrafted brown diamond quilted leather before installation.',
      descGu: 'ફિટિંગ પહેલાં હાથેથી તૈયાર થયેલ વિન્ટેજ ડાયમંડ સીટ કવર.',
    },
    floating: {
      url: '/frames/ezgif-frame-140.jpg',
      labelEn: 'Trajectory Alignment',
      labelGu: 'એરોડાયનેમિક અલાઈનમેન્ટ',
      descEn: 'Suspension and precise orientation towards the motorcycle chassis.',
      descGu: 'હીરો સ્પ્લેન્ડરની સીટ સાથે એકરૂપ થવાની ચોક્કસ દિશા.',
    },
    fitted: {
      url: '/frames/ezgif-frame-285.jpg',
      labelEn: 'Final Motorcycle Installation',
      labelGu: 'સંપૂર્ણ ઇન્સ્ટોલેશન લૂક',
      descEn: 'The completed Hero Splendor with flawless vintage brown leather finish.',
      descGu: 'નવા શાહી વિન્ટેજ બ્રાઉન લૂક સાથે તૈયાર હીરો સ્પ્લેન્ડર.',
    },
  };

  const hotspots = [
    {
      x: 35,
      y: 42,
      titleEn: 'Hand-Stitched Diamond Quilt',
      titleGu: 'હાથેથી ગૂંથેલ ડાયમંડ સિલાઈ',
      descEn: 'Double-row high-tensile nylon stitching that withstands years of heavy road friction.',
      descGu: 'ડબલ રો હાઈ-ટેન્સાઈલ નાયલોન દોરો જે વર્ષોના ઘસારા સામે ટકે છે.',
    },
    {
      x: 55,
      y: 50,
      titleEn: 'Dual-Layer Ergonomic Foam',
      titleGu: 'ડબલ-લેયર આરામદાયક ફોમ',
      descEn: 'Engineered memory cushioning absorbing spine vibrations during bumpy commutes.',
      descGu: 'ખાસ મેમરી ફોમ જે ખાડા-ટેકરા વાળા રસ્તામાં કમરને સુરક્ષા આપે છે.',
    },
    {
      x: 75,
      y: 58,
      titleEn: 'Underside Heavy Tension Webbing',
      titleGu: 'નીચેની મજબૂત ટેન્શન પટ્ટીઓ',
      descEn: 'Industrial rust-proof anchors ensuring the cover never shifts or wrinkles.',
      descGu: 'કાટ ન લાગે તેવી ફિટિંગ પટ્ટીઓ જેથી કવર ક્યારેય લૂઝ ન પડે.',
    },
  ];

  const handleHotspotClick = (index: number) => {
    soundManager.playHapticClick(620, 0.05);
    setActiveHotspot(activeHotspot === index ? null : index);
  };

  const handleExploreClick = () => {
    soundManager.playHapticClick(500, 0.04);
    const elem = document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="showcase" className="relative py-28 md:py-36 bg-[#090807] overflow-hidden border-t border-[#8B542F]/15">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-[#8B542F]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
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

          <p className="mt-4 text-sm sm:text-base text-[#A69B90] leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Interactive View Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">
          {(['fitted', 'floating', 'wall'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                soundManager.playHapticClick(520, 0.04);
                setActiveFrameMode(mode);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                activeFrameMode === mode
                  ? 'bg-gradient-to-r from-[#8B542F] to-[#B77A4C] text-white shadow-lg shadow-[#8B542F]/30'
                  : 'bg-[#15110F] text-[#A69B90] border border-white/5 hover:border-[#8B542F]/40 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{language === 'gu' ? framePreviews[mode].labelGu : framePreviews[mode].labelEn}</span>
            </button>
          ))}
        </div>

        {/* Main Showcase Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 16:9 Cinematic Viewer with Interactive Inspection Hotspots */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-[#8B542F]/40 shadow-2xl bg-[#15110F] group">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={framePreviews[activeFrameMode].url}
                alt="Motorcycle Seat Cover Craftsmanship"
                className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Hotspot Markers on the Image */}
              {hotspots.map((hs, idx) => (
                <div
                  key={idx}
                  style={{ top: `${hs.y}%`, left: `${hs.x}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onClick={() => handleHotspotClick(idx)}
                    className="relative group/hotspot flex items-center justify-center"
                    aria-label="Inspect detail"
                  >
                    <span className="absolute w-8 h-8 rounded-full bg-[#B77A4C]/40 animate-ping" />
                    <span className="relative w-6 h-6 rounded-full bg-[#8B542F] border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                      {idx + 1}
                    </span>
                  </button>

                  {/* Hotspot Popover Tooltip */}
                  {activeHotspot === idx && (
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 p-3.5 rounded-xl bg-[#15110F]/95 border border-[#B77A4C]/60 backdrop-blur-xl shadow-2xl text-left animate-in fade-in zoom-in-95 duration-200 z-30">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B77A4C]" />
                        <span>{language === 'gu' ? hs.titleGu : hs.titleEn}</span>
                      </div>
                      <div className="mt-1 text-[11px] text-[#A69B90] leading-relaxed">
                        {language === 'gu' ? hs.descGu : hs.descEn}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom Info Strip inside Viewer */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-[#E8D7C3]">
                <div className="flex items-center gap-2 bg-black/70 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{language === 'gu' ? framePreviews[activeFrameMode].descGu : framePreviews[activeFrameMode].descEn}</span>
                </div>
                <div className="hidden sm:block text-[11px] text-[#A69B90] bg-black/60 px-2.5 py-1 rounded-md">
                  {language === 'gu' ? 'હોટસ્પોટ પર ક્લિક કરી વિગતો જુઓ' : 'Click hotspots 1-3 to inspect details'}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Technical Features Breakdown & Spec Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-[#15110F] border border-[#8B542F]/30 shadow-xl">
              <div className="text-xs font-mono text-[#B77A4C] tracking-widest uppercase">
                {t.specCardSubtitle}
              </div>
              <h3 className="text-xl font-bold text-white font-display mt-1">
                {t.specCardTitle}
              </h3>

              {/* 4 Feature Points */}
              <div className="mt-6 space-y-4">
                {t.features.map((feat, fIdx) => (
                  <div key={fIdx} className="space-y-1 border-b border-white/5 pb-3 last:border-b-0 last:pb-0">
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B77A4C]" />
                      <span>{feat.title}</span>
                    </div>
                    <p className="text-[11px] text-[#A69B90] leading-relaxed pl-3.5">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Action */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <button
                  onClick={handleExploreClick}
                  className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#8B542F] to-[#B77A4C] hover:from-[#9D5F35] hover:to-[#C68555] text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-[#8B542F]/20 flex items-center justify-center gap-2 group"
                >
                  <span>{t.cta}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
