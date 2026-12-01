import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, ChevronDown, MessageCircle, ShieldCheck } from 'lucide-react';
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
    const elem = document.getElementById('showcase') || document.getElementById('services');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="home"
      className="relative w-full h-screen min-h-[680px] bg-[#12110F] overflow-hidden flex flex-col justify-between"
    >
      {/* 1080p Looping Craft Video */}
      <video
        ref={videoRef}
        src="/videos/motorcycle-seat-cover.mp4"
        autoPlay
        loop
        muted={!isAudioActive}
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Quiet Dark Scrims so video reads clearly without competing glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#12110F]/80 via-[#12110F]/30 to-[#12110F]/90 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#12110F]/80 via-[#12110F]/25 to-transparent pointer-events-none z-10" />

      {/* Upper Content */}
      <div className="relative z-20 pt-24 md:pt-28 px-6 md:px-12 max-w-7xl mx-auto w-full flex justify-between items-start gap-6">
        <div className="max-w-xl text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1C1A18]/90 border border-white/10 mb-4">
            <span className="w-4 h-px bg-[#D89B62]" />
            <span className="text-xs font-medium text-[#EFE9DE]">
              {language === 'gu' ? 'હસ્તકલા • બાઇક સીટ અને બેગ રિપેર' : 'Handcrafted Bike Saddles & Bag Repair'}
            </span>
          </div>

          {/* Solid High-Contrast Display Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-medium tracking-[-0.02em] text-[#EFE9DE] leading-[1.06] font-display">
            <span className="block">{t.mainHeadingLine1}</span>
            <span className="block text-[#D89B62] mt-1">{t.mainHeadingLine2}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-4 text-sm sm:text-base text-[#AAA398] leading-relaxed max-w-lg">
            {t.supportingText}
          </p>

          {/* Primary + Secondary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={handleExploreClick}
              className="h-11 px-5 rounded-lg bg-[#EFE9DE] hover:bg-white active:scale-[0.98] text-[#1F1B16] text-sm font-medium transition-[background-color,transform] duration-150 flex items-center gap-2"
            >
              <span>{t.ctaExplore}</span>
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

        {/* Audio Control */}
        <div className="hidden lg:flex flex-col items-end">
          <button
            onClick={toggleSound}
            className="h-9 px-3.5 rounded-lg bg-[#1C1A18]/90 border border-white/15 text-xs font-medium text-[#EFE9DE] hover:bg-[#262421] transition-colors duration-150 flex items-center gap-2"
            title="Toggle audio"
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
      </div>

      {/* Bottom Summary Card inside Cinema Frame */}
      <div className="relative z-20 pb-6 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1A18]/95 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#262421] border border-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#D89B62]" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-xs font-medium text-[#D89B62]">
                {language === 'gu' ? 'સ્પેશિયલ ક્રાફ્ટ ફિનિશ' : 'Custom Workshop Craft'}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#EFE9DE] font-gujarati">
                {language === 'gu' ? 'બધી જ પ્રકારના સીટ કવર' : 'બધી જ પ્રકારના સીટ કવર (All Types of Seat Covers)'}
              </h3>
              <p className="text-xs sm:text-sm text-[#AAA398] mt-0.5 font-gujarati">
                {language === 'gu'
                  ? 'હીરો સ્પ્લેન્ડર, રોયલ એનફિલ્ડ, એક્ટિવા સહિત તમામ બાઇક અને સ્કૂટર માટે પરફેક્ટ ફિટિંગ'
                  : 'Precision custom handcrafted fitting for Hero Splendor, Royal Enfield, Activa & all two-wheelers'}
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
