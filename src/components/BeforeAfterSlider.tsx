import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface BeforeAfterSliderProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    afterLabel: string;
  };
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ language, t }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const percentage = Math.min(100, Math.max(0, (x / width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    soundManager.playHapticClick(480, 0.04);
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section className="relative py-24 bg-[#090807] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#15110F] border border-[#8B542F]/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B77A4C]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D7C3] uppercase">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-[#A69B90]">
            {t.subheading}
          </p>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[#8B542F]/40 shadow-2xl select-none cursor-ew-resize bg-[#15110F]"
          >
            {/* After Image (Right / Base) - Frame 300 Complete Hero Splendor with brown seat */}
            <img
              src="/frames/ezgif-frame-290.jpg"
              alt="Krishna Custom Craft Finish"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />
            <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-black/75 border border-[#B77A4C]/50 text-xs font-bold text-[#E8D7C3] backdrop-blur-md">
              {t.afterLabel}
            </div>

            {/* Before Image (Left / Clipped) - Frame 160 approaching plain bike */}
            <div
              style={{ width: `${sliderPosition}%` }}
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#B77A4C] shadow-[0_0_20px_rgba(183,122,76,0.6)] z-10"
            >
              <img
                src="/frames/ezgif-frame-160.jpg"
                alt="Original Motorcycle Saddle"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none max-w-none"
                style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
              />
              <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-black/75 border border-white/20 text-xs font-bold text-[#A69B90] backdrop-blur-md">
                {t.beforeLabel}
              </div>
            </div>

            {/* Divider Handle Knob */}
            <div
              style={{ left: `${sliderPosition}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 w-10 h-10 rounded-full bg-[#15110F] border-2 border-[#B77A4C] shadow-[0_0_20px_rgba(0,0,0,0.8),0_0_15px_rgba(183,122,76,0.5)] flex items-center justify-center pointer-events-none"
            >
              <MoveHorizontal className="w-5 h-5 text-white" />
            </div>
          </div>

          {/* Hint under slider */}
          <div className="mt-3 text-center text-xs text-[#A69B90]/70 flex items-center justify-center gap-2">
            <MoveHorizontal className="w-3.5 h-3.5 text-[#B77A4C]" />
            <span>
              {language === 'gu'
                ? 'સ્લાઇડરને ડાબે-જમણે ખસેડીને ફેરફાર જુઓ'
                : 'Drag slider left and right to inspect the transformation'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
