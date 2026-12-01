import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesData } from '../data/translations';
import {
  Bike,
  Luggage,
  SlidersHorizontal,
  Scissors,
  Ruler,
  Sparkles,
  Zap,
  MessageCircle,
  Clock,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { soundManager } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
    filterAll: string;
    filterMotorcycle: string;
    filterBags: string;
    filterGarments: string;
    bookInquiry: string;
    turnaroundLabel: string;
  };
}

export const Services: React.FC<ServicesProps> = ({ language, t }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'motorcycle' | 'bag' | 'garment'>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsContainerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-card-item',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsContainerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const getIcon = (iconName: string) => {
    const props = { className: 'w-4 h-4 text-[#8B4E24]', strokeWidth: 1.5 };
    switch (iconName) {
      case 'Bike':
        return <Bike {...props} />;
      case 'Luggage':
        return <Luggage {...props} />;
      case 'SlidersHorizontal':
        return <SlidersHorizontal {...props} />;
      case 'Scissors':
        return <Scissors {...props} />;
      case 'Ruler':
        return <Ruler {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Zap':
        return <Zap {...props} />;
      default:
        return <Scissors {...props} />;
    }
  };

  const filteredServices = servicesData.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const handleFilterClick = (filter: 'all' | 'motorcycle' | 'bag' | 'garment') => {
    soundManager.playHapticClick(480, 0.04);
    setActiveFilter(filter);
  };

  const handleInquiry = (serviceName: string) => {
    soundManager.playHapticClick(650, 0.05);
    const msg = encodeURIComponent(
      language === 'gu'
        ? `નમસ્તે ક્રિષ્ના સિટકવર, મારે "${serviceName}" સેવા વિશે પૂછપરછ કરવી છે.`
        : `Hello Krishna Seat Cover, I would like to inquire about "${serviceName}" service.`
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  return (
    <section ref={sectionRef} id="services" className="relative py-20 md:py-28 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
            <span className="w-5 h-px bg-[#8B4E24]" />
            <span>{t.tag}</span>
            <span className="w-5 h-px bg-[#8B4E24]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1B16] tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed max-w-2xl mx-auto">
            {t.subheading}
          </p>

          {/* Interactive Filter Tabs */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-2">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'motorcycle', label: t.filterMotorcycle },
              { id: 'bag', label: t.filterBags },
              { id: 'garment', label: t.filterGarments },
            ].map((f) => {
              const isSelected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => handleFilterClick(f.id as 'all' | 'motorcycle' | 'bag' | 'garment')}
                  className={`h-10 px-4 rounded-lg text-xs font-medium transition-[background-color,color,border-color] duration-150 border ${
                    isSelected
                      ? 'bg-[#8B4E24] text-white border-[#8B4E24]'
                      : 'bg-[#FFFFFF] text-[#5E554A] border-[#1F1B16]/10 hover:text-[#1F1B16] hover:border-[#1F1B16]/25'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div ref={cardsContainerRef} className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const title = language === 'gu' ? service.titleGu : service.titleEn;
            const shortDesc = language === 'gu' ? service.shortDescGu : service.shortDescEn;
            const fullDesc = language === 'gu' ? service.fullDescGu : service.fullDescEn;
            const features = language === 'gu' ? service.featuresGu : service.featuresEn;
            const turnaround = language === 'gu' ? service.turnaroundGu : service.turnaroundEn;

            return (
              <div
                key={service.id}
                className="service-card-item group rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 hover:border-[#8B4E24]/45 transition-[border-color,box-shadow] duration-150 flex flex-col justify-between overflow-hidden shadow-[0_1px_3px_rgba(31,27,22,0.05)] hover:shadow-[0_8px_24px_rgba(31,27,22,0.08)]"
              >
                {/* Clean Image Frame */}
                <div className="relative h-48 w-full overflow-hidden bg-[#EFE9DF]">
                  <img
                    src={service.image}
                    alt={title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B16]/55 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-xs font-medium tabular-nums px-2.5 py-1 rounded-md bg-[#FDFBF7]/95 text-[#1F1B16] border border-[#1F1B16]/10">
                      #{service.number}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#FDFBF7]/95 border border-[#1F1B16]/10 flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>

                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1F1B16]/85 text-xs text-[#EFE9DE]">
                    <Clock className="w-3.5 h-3.5 text-[#D89B62]" strokeWidth={1.5} />
                    <span>{turnaround}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1F1B16] font-display flex items-center justify-between gap-2">
                      <span>{title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#7B7266] group-hover:text-[#8B4E24] transition-colors duration-150 shrink-0" strokeWidth={1.5} />
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-[#8B4E24]">
                      {shortDesc}
                    </p>

                    <p className="mt-2.5 text-sm text-[#5E554A] leading-relaxed line-clamp-3">
                      {fullDesc}
                    </p>

                    <div className="mt-4 pt-4 seam-divider space-y-2">
                      {features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-[#5E554A]">
                          <Check className="w-4 h-4 text-[#8B4E24] shrink-0" strokeWidth={1.5} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1F1B16]/10">
                    <button
                      onClick={() => handleInquiry(title)}
                      className="w-full h-10 px-4 rounded-lg bg-[#EFE9DF] hover:bg-[#8B4E24] active:scale-[0.98] text-[#1F1B16] hover:text-white text-xs font-medium transition-[background-color,color,transform] duration-150 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      <span>{t.bookInquiry}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
