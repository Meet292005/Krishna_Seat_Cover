import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, ChevronDown, MessageCircle, Wrench } from 'lucide-react';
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

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const progress = video.currentTime / video.duration;

    if (progress <= 0.20) {
      setActivePhaseIndex(0);
    } else if (progress <= 0.40) {
      setActivePhaseIndex(1);
    } else if (progress <= 0.75) {
      setActivePhaseIndex(2);
    } else {
      setActivePhaseIndex(3);
    }
  };

  // Interactive jump-to-phase on click
  const handlePhaseJump = (phaseIdx: number) => {
    soundManager.playHapticClick(520, 0.04);
    const video = videoRef.current;
    const targets = [0.02, 0.25, 0.5, 0.8];
    if (video && video.duration) {
      video.currentTime = video.duration * targets[phaseIdx];
    }
    setActivePhaseIndex(phaseIdx);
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
    const elem = document.getElementById('showcase') || document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeCinematicText = t.cinematicTexts[activePhaseIndex] || t.cinematicTexts[0];

  return (
    <div
      id="jacket-zipper"
      className="relative w-full h-screen min-h-[680px] bg-[#12110F] overflow-hidden flex flex-col justify-between"
    >
      {/* 1080p Looping Jacket Zipper Video */}
      <video
        ref={videoRef}
        src="/videos/jacket-zipper.mp4"
        autoPlay
        loop
        muted={!isAudioActive}
        playsInline
        onTimeUpdate={handleTimeUpdate}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Clean Contrast Scrims */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#12110F]/80 via-[#12110F]/30 to-[#12110F]/90 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#12110F]/80 via-[#12110F]/25 to-transparent pointer-events-none z-10" />

      {/* Top Overlay Area */}
      <div className="relative z-20 pt-20 md:pt-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start gap-6">
        {/* Left Title Block */}
        <div className="max-w-xl text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1C1A18]/90 border border-white/10 mb-4">
            <span className="w-4 h-px bg-[#D89B62]" />
            <span className="text-xs font-medium text-[#EFE9DE]">
              {language === 'gu' ? 'જેકેટ અને બેગ ઝિપ રિપેરિંગ' : 'Heavy-Duty Zipper & Leather Fix'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-medium tracking-[-0.02em] text-[#EFE9DE] leading-[1.08] font-display">
            <span className="block">{t.mainHeadingLine1}</span>
            <span className="block text-[#D89B62] mt-1">{t.mainHeadingLine2}</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#AAA398] leading-relaxed max-w-lg">
            {t.supportingText}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={handleExploreClick}
              className="h-11 px-5 rounded-lg bg-[#EFE9DE] hover:bg-white active:scale-[0.98] text-[#1F1B16] text-sm font-medium transition-[background-color,transform] duration-150 flex items-center gap-2"
            >
              <span>{language === 'gu' ? 'ક્રાફ્ટ ડિટેલ્સ જુઓ' : 'Inspect Craft Details'}</span>
              <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="h-11 px-5 rounded-lg bg-[#1C1A18]/90 hover:bg-[#262421] active:scale-[0.98] text-[#EFE9DE] text-sm font-medium border border-white/15 transition-[background-color,border-color,transform] duration-150 flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#4CC38A]" strokeWidth={1.5} />
              <span>{t.ctaWhatsApp}</span>
            </button>
          </div>
        </div>

        {/* Right Interactive Phase Card + Sound Toggle */}
        <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-3">
          <div className="hidden lg:flex items-center">
            <button
              onClick={toggleSound}
              className="h-9 px-3.5 rounded-lg bg-[#1C1A18]/90 border border-white/15 text-xs font-medium text-[#EFE9DE] hover:bg-[#262421] transition-colors duration-150 flex items-center gap-2"
              title="Toggle ambient sound"
            >
              {isAudioActive ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#D89B62]" strokeWidth={1.5} />
                  <span>{t.soundOn}</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-[#AAA398]" strokeWidth={1.5} />
                  <span>{t.soundOff}</span>
                </>
              )}
            </button>
          </div>

          <div className="w-full sm:max-w-md lg:w-80 p-4 rounded-2xl bg-[#1C1A18]/95 border border-white/10">
            {/* Interactive 4-Phase Step Selector */}
            <div className="grid grid-cols-4 gap-1.5 pb-3 mb-3 border-b border-white/10">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => handlePhaseJump(idx)}
                  className={`py-1 rounded-md text-xs font-mono tabular-nums transition-colors duration-150 ${
                    activePhaseIndex === idx
                      ? 'bg-[#D89B62] text-[#1F1B16] font-semibold'
                      : 'bg-[#262421] text-[#AAA398] hover:text-[#EFE9DE]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <div className="text-xs font-medium text-[#D89B62]">
              {activeCinematicText.tag}
            </div>
            <div className="mt-1 text-base font-semibold text-[#EFE9DE] font-display">
              {activeCinematicText.heading}
            </div>
            <p className="mt-1 text-xs text-[#AAA398] leading-relaxed">
              {activeCinematicText.subtext}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="relative z-20 pb-6 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1A18]/95 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#262421] border border-white/10 flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5 text-[#D89B62]" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-xs font-medium text-[#D89B62]">
                {language === 'gu' ? 'હેવી-ડ્યુટી ઝિપ રિપેરિંગ' : 'Heavy-Duty Repair'}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#EFE9DE] font-gujarati">
                {language === 'gu' ? 'બધી જ પ્રકારના જેકેટ અને બેગ રિપેરિંગ' : 'All Types of Jacket & Bag Zipper Repair'}
              </h3>
              <p className="text-xs sm:text-sm text-[#AAA398] mt-0.5 font-gujarati">
                {language === 'gu'
                  ? 'ઓરિજિનલ સિલ્વર મેટલ ચેઇન, રનર રિપ્લેસમેન્ટ અને ટકાઉ સિલાઈ કામ'
                  : 'Original silver metal zipper replacement, smooth runners & durable stitching'}
              </p>
            </div>
          </div>

          <button
            onClick={handleWhatsAppClick}
            className="h-10 px-4 rounded-lg bg-[#8B4E24] hover:bg-[#9E5E32] active:scale-[0.98] text-white text-xs font-medium transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0"
          >
            {language === 'gu' ? 'ભાવ પૂછો' : 'Inquire Now'}
          </button>
        </div>
      </div>
    </div>
  );
};
