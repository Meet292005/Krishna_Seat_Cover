import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles, ChevronDown } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface CinematicTextItem {
  phase: number;
  tag: string;
  heading: string;
  subtext: string;
}

interface JacketZipperCanvasProps {
  language: 'en' | 'gu';
  t: {
    sectionName: string;
    smallLabel: string;
    mainHeadingLine1: string;
    mainHeadingLine2: string;
    mainHeading: string;
    supportingText: string;
    ctaExplore: string;
    ctaWhatsApp: string;
    scrollIndicator: string;
    frameCounter: string;
    cinematicTexts: CinematicTextItem[];
    phases: Array<{ label: string; desc: string }>;
    soundOn: string;
    soundOff: string;
  };
}

export const JacketZipperCanvas: React.FC<JacketZipperCanvasProps> = ({ language, t }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const [isAudioActive, setIsAudioActive] = useState<boolean>(false);

  // Sync the cinematic narrative text card to the exact timestamps of the 1080p video
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const progress = video.currentTime / video.duration;

    if (progress <= 0.20) {
      setActivePhaseIndex(0); // Phase 1: Zipper Collection (0-20%)
    } else if (progress <= 0.40) {
      setActivePhaseIndex(1); // Phase 2: Damaged Jacket (20-40%)
    } else if (progress <= 0.75) {
      setActivePhaseIndex(2); // Phase 3: Zipper Replacement (40-75%)
    } else {
      setActivePhaseIndex(3); // Phase 4: Final Restored Jacket (75-100%)
    }
  };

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
        ? 'નમસ્તે ક્રિષ્ના સિટકવર, હું તમારી વેબસાઇટ જોઈને સંપર્ક કરું છું. મારે જેકેટ ઝિપ રિપ્લેસમેન્ટ / ચેઇન રિપેરિંગ માટે પૂછપરછ કરવી છે.'
        : 'Hello Krishna Seat Cover, I saw your website and would like to inquire about jacket zipper replacement & chain repair.'
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  const handleExploreClick = () => {
    soundManager.playHapticClick(480, 0.04);
    const elem = document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Active minimal cinematic text based on video playback phase
  const activeCinematicText = t.cinematicTexts[activePhaseIndex] || t.cinematicTexts[0];

  return (
    <div
      id="jacket-zipper"
      className="relative w-full h-screen min-h-[680px] bg-[#080706] overflow-hidden flex flex-col justify-between"
    >
      {/* High Quality 1080p Looping Source Video */}
      <video
        ref={videoRef}
        src="/videos/jacket-zipper.mp4"
        autoPlay
        loop
        muted={!isAudioActive}
        playsInline
        onTimeUpdate={handleTimeUpdate}
        className="absolute inset-0 w-full h-full object-cover z-0 cursor-default"
      />

      {/* Deep cinematic obsidian atmospheric overlays matching site aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/85 via-transparent to-[#080706]/95 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#080706]/40 to-[#080706]/90 pointer-events-none z-10" />

      {/* Top Header Floating Space */}
      <div className="relative z-20 pt-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start gap-6 pointer-events-none">
        {/* Main Section Branding & Title */}
        <div className="max-w-xl text-left pointer-events-auto">
          {/* Small Precision Repair Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 backdrop-blur-md mb-4 shadow-xl shadow-black/60">
            <span className="w-2 h-2 rounded-full bg-[#D89B62] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E5D4] uppercase">
              {t.smallLabel}
            </span>
          </div>

          {/* Main Headings */}
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-2xl font-display">
            <span className="block text-white/95">{t.mainHeadingLine1}</span>
            <span className="block bg-gradient-to-r from-[#D89B62] via-[#F3E5D4] to-[#C58A55] bg-clip-text text-transparent">
              {t.mainHeadingLine2}
            </span>
          </h2>

          {/* Supporting Text */}
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-[#A89C91] leading-relaxed max-w-lg drop-shadow-md">
            {t.supportingText}
          </p>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={handleExploreClick}
              className="group relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(216,155,98,0.45)] hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <span>{t.ctaExplore}</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#120E0C]/90 hover:bg-[#1A1411] text-[#F3E5D4] hover:text-white text-xs sm:text-sm font-semibold tracking-wide border border-[#C58A55]/35 backdrop-blur-md transition-all duration-300 hover:border-[#D89B62] hover:shadow-[0_0_25px_rgba(197,138,85,0.35)] active:scale-[0.98] flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{t.ctaWhatsApp}</span>
            </button>
          </div>
        </div>

        {/* Right Floating Minimal Cinematic Text Card (Synchronized with video phase) */}
        <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-3 pointer-events-auto">
          {/* Audio Toggle */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={toggleSound}
              className="px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/30 backdrop-blur-md text-xs text-[#F3E5D4] hover:text-white hover:border-[#D89B62] transition-all flex items-center gap-2 shadow-lg"
              title="Toggle ambient sound"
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

          {/* Dynamic Minimal Cinematic Text Overlay Card */}
          <div className="w-full sm:max-w-md lg:max-w-sm p-4 sm:p-5 rounded-2xl bg-[#120E0C]/90 border border-[#C58A55]/35 backdrop-blur-xl shadow-2xl transition-all duration-500">
            <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-2.5">
              <span className="text-[10px] tracking-[0.2em] font-mono uppercase font-bold text-[#D89B62]">
                {activeCinematicText.tag}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/70 border border-[#C58A55]/30 text-[#F3E5D4]">
                PHASE 0{activePhaseIndex + 1}
              </span>
            </div>

            {/* Minimal Cinematic Heading */}
            <div className="text-lg sm:text-xl font-extrabold text-white font-display tracking-tight transition-all duration-300">
              "{activeCinematicText.heading}"
            </div>

            {/* Subtext description */}
            <p className="mt-1.5 text-xs text-[#A89C91] leading-relaxed">
              {activeCinematicText.subtext}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Service Banner: All Types of Jacket Zipper Repair */}
      <div className="relative z-20 pb-8 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#120E0C]/90 border border-[#C58A55]/35 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#9E5E32] to-[#542E15] flex items-center justify-center shrink-0 border border-[#D89B62]/40 shadow-inner">
              <Sparkles className="w-6 h-6 text-[#F3E5D4]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#D89B62] font-semibold mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D89B62] animate-pulse" />
                <span>{language === 'gu' ? 'હેવી-ડ્યુટી મરામત' : 'HEAVY-DUTY REPAIR'}</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-extrabold text-white font-gujarati tracking-wide flex items-center gap-2">
                <span>{language === 'gu' ? 'બધી જ પ્રકારના જેકેટ અને બેગ રિપેરિંગ' : 'All Types of Jacket & Bag Zipper Repair'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#A89C91] mt-0.5 font-gujarati">
                {language === 'gu'
                  ? 'ઓરિજિનલ સિલ્વર મેટલ ચેઇન, રનર રિપ્લેસમેન્ટ અને ટકાઉ સિલાઈ કામ'
                  : 'Original silver metal zipper replacement, smooth runners & durable stitching'}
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
          <span>{language === 'gu' ? 'નીચે અમારી સેવાઓ જુઓ' : 'Scroll down for our services'}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#D89B62]" />
        </div>
      </div>
    </div>
  );
};
