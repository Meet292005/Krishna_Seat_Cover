import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';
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
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(100, Math.max(0, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    soundManager.playHapticClick(480, 0.04);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((p) => Math.min(100, p + 5));
    }
  };

  return (
    <section className="relative py-20 md:py-24 bg-[#EFE9DF] border-b border-[#1F1B16]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
              <span className="w-5 h-px bg-[#8B4E24]" />
              <span>{t.tag}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1F1B16] tracking-tight font-display">
              {t.heading}
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#5E554A] leading-relaxed">
              {t.subheading}
            </p>
          </div>

          {/* Interactive Quick Preset Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {[
              { label: language === 'gu' ? 'પહેલા (Before)' : 'Before', val: 85 },
              { label: '50 / 50', val: 50 },
              { label: language === 'gu' ? 'પછી (After)' : 'After', val: 15 },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => {
                  soundManager.playHapticClick(500, 0.04);
                  setSliderPosition(preset.val);
                }}
                className="h-9 px-3.5 rounded-lg bg-[#FFFFFF] hover:bg-[#FDFBF7] border border-[#1F1B16]/10 text-xs font-medium text-[#1F1B16] transition-colors duration-150 tabular-nums"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after seat cover comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPosition)}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#1F1B16]/15 shadow-[0_12px_32px_rgba(31,27,22,0.12)] select-none cursor-ew-resize bg-[#12110F] touch-none focus:outline-none focus:ring-2 focus:ring-[#8B4E24]"
          >
            {/* After Image (Right / Base) */}
            <img
              src="/frames/ezgif-frame-290.jpg"
              alt="Krishna Custom Craft Finish"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />
            <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-[#8B4E24] text-xs font-medium text-white">
              {t.afterLabel}
            </div>

            {/* Before Image (Left / Clipped) */}
            <div
              style={{ width: `${sliderPosition}%` }}
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white z-10"
            >
              <img
                src="/frames/ezgif-frame-160.jpg"
                alt="Original Motorcycle Saddle"
                className="absolute inset-y-0 left-0 h-full object-cover object-center pointer-events-none max-w-none"
                style={{ width: containerWidth ? `${containerWidth}px` : '100%' }}
              />
              <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-[#1F1B16]/90 text-xs font-medium text-[#EFE9DE]">
                {t.beforeLabel}
              </div>
            </div>

            {/* Slider Handle Knob */}
            <div
              style={{ left: `${sliderPosition}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 w-11 h-11 rounded-full bg-[#FFFFFF] border-2 border-[#8B4E24] shadow-[0_4px_14px_rgba(31,27,22,0.3)] flex items-center justify-center pointer-events-none"
            >
              <MoveHorizontal className="w-5 h-5 text-[#1F1B16]" strokeWidth={1.75} />
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-[#5E554A] flex items-center justify-center gap-2">
            <MoveHorizontal className="w-4 h-4 text-[#8B4E24]" strokeWidth={1.5} />
            <span>
              {language === 'gu'
                ? 'તફાવત જોવા સ્લાઇડરને ડાબે કે જમણે ખસેડો (અથવા ઉપરના બટન દબાવો)'
                : 'Drag the handle left or right, or use the preset buttons above'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
