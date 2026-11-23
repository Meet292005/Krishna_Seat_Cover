import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesData } from '../data/translations';

gsap.registerPlugin(ScrollTrigger);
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

  // GSAP ScrollTrigger reveal effect for cards
  useEffect(() => {
    if (!sectionRef.current || !cardsContainerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-card-item',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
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

  // Map icon strings to Lucide components with luminous antique gold styling
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bike':
        return <Bike className="w-6 h-6 text-[#D89B62]" />;
      case 'Luggage':
        return <Luggage className="w-6 h-6 text-[#D89B62]" />;
      case 'SlidersHorizontal':
        return <SlidersHorizontal className="w-6 h-6 text-[#D89B62]" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-[#D89B62]" />;
      case 'Ruler':
        return <Ruler className="w-6 h-6 text-[#D89B62]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#D89B62]" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#D89B62]" />;
      default:
        return <Scissors className="w-6 h-6 text-[#D89B62]" />;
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
    <section ref={sectionRef} id="services" className="relative py-28 md:py-36 bg-[#080706] overflow-hidden">
      {/* Background warm amber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#9E5E32]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 mb-4 shadow-xl shadow-black/50">
            <span className="w-2 h-2 rounded-full bg-[#D89B62]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E5D4] uppercase">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A89C91] leading-relaxed max-w-2xl mx-auto">
            {t.subheading}
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-2">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'motorcycle', label: t.filterMotorcycle },
              { id: 'bag', label: t.filterBags },
              { id: 'garment', label: t.filterGarments },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => handleFilterClick(f.id as 'all' | 'motorcycle' | 'bag' | 'garment')}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeFilter === f.id
                    ? 'bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] text-white shadow-[0_0_25px_rgba(216,155,98,0.45)]'
                    : 'bg-[#120E0C]/90 text-[#A89C91] border border-[#C58A55]/25 hover:border-[#D89B62]/50 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Services Grid with ScrollTrigger Reveal */}
        <div ref={cardsContainerRef} className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const title = language === 'gu' ? service.titleGu : service.titleEn;
            const shortDesc = language === 'gu' ? service.shortDescGu : service.shortDescEn;
            const fullDesc = language === 'gu' ? service.fullDescGu : service.fullDescEn;
            const features = language === 'gu' ? service.featuresGu : service.featuresEn;
            const turnaround = language === 'gu' ? service.turnaroundGu : service.turnaroundEn;

            return (
              <div
                key={service.id}
                className="service-card-item group relative rounded-3xl bg-gradient-to-b from-[#120E0C] to-[#0D0A09] border border-[#C58A55]/25 hover:border-[#D89B62]/65 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-2xl hover:shadow-[0_25px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(197,138,85,0.22)] hover:-translate-y-1.5"
              >
                {/* Visual Image Banner with Subtle Zoom */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/40 to-black/30" />

                  {/* Number Badge Top Left */}
                  <div className="absolute top-4 left-4">
                    <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-black/75 border border-[#C58A55]/40 text-[#F3E5D4] backdrop-blur-md">
                      SERVICE {service.number}
                    </span>
                  </div>

                  {/* Icon Top Right */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/70 border border-[#C58A55]/30 backdrop-blur-md flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>

                  {/* Turnaround Pill Bottom Right */}
                  <div className="absolute bottom-3 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/85 border border-[#C58A55]/25 text-[11px] text-[#A89C91]">
                    <Clock className="w-3 h-3 text-[#D89B62]" />
                    <span>{turnaround}</span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display group-hover:text-[#F3E5D4] transition-colors flex items-center justify-between">
                      <span>{title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#A89C91] group-hover:text-[#D89B62] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>

                    <p className="mt-2 text-xs font-semibold text-[#D89B62] tracking-wide">
                      {shortDesc}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-[#A89C91] leading-relaxed line-clamp-3">
                      {fullDesc}
                    </p>

                    {/* Features List */}
                    <div className="mt-5 space-y-2 border-t border-white/5 pt-4">
                      {features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-[#E5D5C5]/90">
                          <Check className="w-3.5 h-3.5 text-[#D89B62] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inquire Action Button */}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <button
                      onClick={() => handleInquiry(title)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#1A1411] hover:bg-gradient-to-r hover:from-[#9E5E32] hover:to-[#D89B62] text-[#F3E5D4] hover:text-white border border-[#C58A55]/30 hover:border-transparent text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20 group-hover/btn:text-white group-hover/btn:fill-white" />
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
