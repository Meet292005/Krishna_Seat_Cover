import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles, ChevronDown } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface HeroCanvasProps {
  language: 'en' | 'gu';
  t: {
    smallLabel: string;
    mainHeadingLine1: string;
    mainHeadingLine2: string;
    supportingText: string;
    ctaExplore: string;
    ctaWhatsApp: string;
    scrollIndicator: string;
    frameCounter: string;
    phases: Array<{ label: string; desc: string }>;
    soundOn: string;
    soundOff: string;
  };
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ language, t }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isAudioActive, setIsAudioActive] = useState<boolean>(false);

  const toggleSound = () => {
    const isNowActive = soundManager.toggleMute();
    setIsAudioActive(isNowActive);
    if (videoRef.current) {
      videoRef.current.muted = !isNowActive;
    }
  };

  const handleWhatsAppClick = () => {
    soundManager.playHapticClick(700, 0.06);
    const msg = encodeURIComponent(
      language === 'gu'
        ? 'નમસ્તે ક્રિષ્ના સિટકવર, હું તમારી વેબસાઇટ જોઈને સંપર્ક કરું છું. મારે બાઇક સીટ કવર / રિપેરિંગ માટે પૂછપરછ કરવી છે.'
        : 'Hello Krishna Seat Cover, I saw your website and would like to inquire about custom seat covers / repairing services.'
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  const handleExploreClick = () => {
    soundManager.playHapticClick(480, 0.04);
    const elem = document.getElementById('jacket-zipper') || document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="home"
      className="relative w-full h-screen min-h-[680px] bg-[#080706] overflow-hidden flex flex-col justify-between"
    >
      {/* High Quality 1080p Looping Source Video */}
      <video
        ref={videoRef}
        src="/videos/motorcycle-seat-cover.mp4"
        autoPlay
        loop
        muted={!isAudioActive}
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 cursor-default"
      />

      {/* Deep cinematic obsidian atmospheric overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/85 via-transparent to-[#080706]/95 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#080706]/40 to-[#080706]/90 pointer-events-none z-10" />

      {/* Top Header Floating Space */}
      <div className="relative z-20 pt-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex justify-between items-start pointer-events-none">
        {/* Main Hero Branding & Title */}
        <div className="max-w-xl text-left pointer-events-auto">
          {/* Small Craft Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 backdrop-blur-md mb-4 shadow-xl shadow-black/60">
            <span className="w-2 h-2 rounded-full bg-[#D89B62] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E5D4] uppercase">
              {t.smallLabel}
            </span>
          </div>

          {/* Main Headings */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05] drop-shadow-2xl font-display">
            <span className="block text-white/95">{t.mainHeadingLine1}</span>
            <span className="block bg-gradient-to-r from-[#D89B62] via-[#F3E5D4] to-[#C58A55] bg-clip-text text-transparent">
              {t.mainHeadingLine2}
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-4 text-sm sm:text-base text-[#A89C91] leading-relaxed max-w-lg drop-shadow-md">
            {t.supportingText}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={handleExploreClick}
              className="group relative px-6 py-3 rounded-full bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(216,155,98,0.45)] hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <span>{t.ctaExplore}</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="px-6 py-3 rounded-full bg-[#120E0C]/90 hover:bg-[#1A1411] text-[#F3E5D4] hover:text-white text-xs sm:text-sm font-semibold tracking-wide border border-[#C58A55]/35 backdrop-blur-md transition-all duration-300 hover:border-[#D89B62] hover:shadow-[0_0_25px_rgba(197,138,85,0.35)] active:scale-[0.98] flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{t.ctaWhatsApp}</span>
            </button>
          </div>
        </div>

        {/* Right Floating Quick Controls */}
        <div className="hidden lg:flex flex-col items-end gap-3 pointer-events-auto">
          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            className="px-3.5 py-2 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/30 backdrop-blur-md text-xs text-[#F3E5D4] hover:text-white hover:border-[#D89B62] transition-all flex items-center gap-2 shadow-lg"
            title="Toggle audio"
          >
            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#D89B62]" />
                <span>{t.soundOn}</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#A89C91]" />
                <span>{t.soundOff}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Banner: Badhi j prakar na seatcover */}
      <div className="relative z-20 pb-8 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#120E0C]/90 border border-[#C58A55]/35 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#9E5E32] to-[#542E15] flex items-center justify-center shrink-0 border border-[#D89B62]/40 shadow-inner">
              <Sparkles className="w-6 h-6 text-[#F3E5D4]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#D89B62] font-semibold mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62] animate-pulse" />
                <span>{language === 'gu' ? 'સ્પેશિયલ ક્રાફ્ટ ફિનિશ' : 'SPECIAL CRAFT FINISH'}</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-extrabold text-white font-gujarati tracking-wide flex items-center gap-2">
                <span>{language === 'gu' ? 'બધી જ પ્રકારના સીટ કવર' : 'બધી જ પ્રકારના સીટ કવર (All Types of Seat Covers)'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#A89C91] mt-0.5 font-gujarati">
                {language === 'gu'
                  ? 'હીરો સ્પ્લેન્ડર, રોયલ એનફિલ્ડ, એક્ટિવા સહિત તમામ બાઇક અને સ્કૂટર માટે પરફેક્ટ ફિટિંગ'
                  : 'Precision custom handcrafted fitting for Hero Splendor, Royal Enfield, Activa & all two-wheelers'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={handleWhatsAppClick}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] hover:shadow-[0_0_20px_rgba(216,155,98,0.4)] text-white text-xs font-semibold tracking-wide transition-all shadow-md flex items-center gap-2 whitespace-nowrap"
            >
              <span>{language === 'gu' ? 'ભાવ પૂછો' : 'Inquire Now'}</span>
            </button>
          </div>
        </div>

        {/* Bottom subtle scroll prompt */}
        <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-[#A89C91]/80 tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62] animate-ping" />
          <span>{language === 'gu' ? 'નીચે જેકેટ ઝિપ રિપેરિંગ જુઓ' : 'Scroll down for Jacket Zipper Repair'}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#D89B62]" />
        </div>
      </div>
    </div>
  );
};
