import React, { useState } from 'react';
import { ChevronDown, Search, MessageCircle } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface FaqSectionProps {
  language: 'en' | 'gu';
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      qEn: 'Which bike and scooter models do you make custom seat covers for?',
      qGu: 'તમે કઈ-કઈ બાઇક અને સ્કૂટર માટે સીટ કવર બનાવો છો?',
      aEn: 'We craft and fit waterproof diamond-quilted seat covers and high-density memory foam cushions for Hero Splendor, Honda Shine, Activa, Suzuki Access, Royal Enfield Bullet/Classic, Bajaj Pulsar, TVS Jupiter, and all two-wheelers in 30–45 minutes.',
      aGu: 'અમે હીરો સ્પ્લેન્ડર, હોન્ડા શાઇન, એક્ટિવા, એક્સેસ, રોયલ એનફિલ્ડ બુલેટ, પલ્સર અને તમામ બાઇક-સ્કૂટર માટે વોટરપ્રૂફ ડાયમંડ સીટ કવર અને આરામદાયક ફોમ ફિટિંગ માત્ર ૩૦–૪૫ મિનિટમાં કરી આપીએ છીએ.',
    },
    {
      qEn: 'Do you replace broken metal zippers on leather and winter jackets?',
      qGu: 'શું લેધર જેકેટ અને વિન્ટર જેકેટની તૂટેલી મેટલ ચેઇન બદલી આપો છો?',
      aEn: 'Yes. We provide same-day heavy-gauge brass and silver metal zipper replacement, two-way sliders, and runner fixes for biker leather jackets, bomber jackets, windcheaters, and hoodies without damaging the inner lining.',
      aGu: 'હા. બાઇકર લેધર જેકેટ, બોમ્બર જેકેટ, વિન્ડચીટર અને હૂડીઝની અટવાતી કે તૂટેલી ચેઇન તથા રનરનું તે જ દિવસે હેવી-ડ્યુટી મેટલ ઝિપ સાથે પરફેક્ટ ફિટિંગ કરી આપવામાં આવે છે.',
    },
    {
      qEn: 'What types of bags, luggage, and chains can you repair?',
      qGu: 'કયા પ્રકારની બેગ, સૂટકેસ અને ચેઇનનું રિપેરિંગ થાય છે?',
      aEn: 'We restore school backpacks, college bags, laptop bags, travel duffels, trolley suitcases (wheels, pull handles, main zip), trekking rucksacks, and ladies handbags. Express zipper slider repairs take 15–20 minutes.',
      aGu: 'સ્કૂલ બેગ, કોલેજ બેગ, લેપટોપ બેગ, ટ્રાવેલ ટ્રોલી સૂટકેસ (વ્હીલ, હેન્ડલ, ચેઇન), ટ્રેકિંગ બેગ અને લેડીઝ પર્સનું મજબૂત રિપેરિંગ થાય છે. ઝિપ અને રનરનું કામ ૧૫–૨૦ મિનિટમાં પૂર્ણ થાય છે.',
    },
    {
      qEn: 'Do you do shirt, pant, and jeans fitting with original hem preservation?',
      qGu: 'શું શર્ટ, પેન્ટ અને જીન્સ ફિટિંગ ઓરિજિનલ ફિનિશિંગ સાથે થાય છે?',
      aEn: 'Yes. Our master tailoring covers slim-fit shirt shaping, formal trouser waist adjustments and leg tapering, plus heavy denim jeans alterations that preserve your original factory hem stitch.',
      aGu: 'હા. શર્ટ સ્લિમ-ફિટિંગ, ફોર્મલ પેન્ટની કમર અને મોરી ટેપરિંગ તેમજ જીન્સની લંબાઈ ઓરિજિનલ હેમ (મોરી) જળવાઈ રહે તે રીતે એક્સપર્ટ સિલાઈથી કરી આપવામાં આવે છે.',
    },
    {
      qEn: 'What are your shop address, timings, and how can I get an estimate?',
      qGu: 'દુકાનનું સરનામું, સમય શું છે અને ભાવ કેવી રીતે પૂછી શકાય?',
      aEn: 'Our workshop is located at Dipali Chowk, Bortalav Bank Colony Road, Bhavnagar (364003) and is open all 7 days from 9:00 AM to 9:00 PM. Send a photo of your bike seat, bag, jacket, or clothes on WhatsApp for quick pricing.',
      aGu: 'અમારી દુકાન દીપાલી ચોક, બોરતળાવ બેંક કોલોની રોડ, ભાવનગર (૩૬૪૦૦૩) ખાતે સાતેય દિવસ સવારે ૯ થી રાત્રે ૯ સુધી ખુલ્લી રહે છે. બાઇક સીટ, બેગ, જેકેટ કે કપડાંનો ફોટો વ્હોટ્સએપ પર મોકલી તુરંત ભાવ પૂછી શકો છો.',
    },
  ];

  // Combined high-intent search keywords users actively look for (clickable to filter/inquire)
  const quickSearchTags = [
    { labelEn: 'Hero Splendor Seat Cover', labelGu: 'હીરો સ્પ્લેન્ડર સીટ કવર', target: 'services', query: 'Motorcycle Seat Cover (Splendor)' },
    { labelEn: 'Activa & Scooter Cushion', labelGu: 'એક્ટિવા સ્કૂટર ગાદી કવર', target: 'services', query: 'Scooter / Activa Seat Cover' },
    { labelEn: 'Royal Enfield Diamond Saddle', labelGu: 'બુલેટ ડાયમંડ સીટ કવર', target: 'services', query: 'Royal Enfield Diamond Seat Cover' },
    { labelEn: 'Leather Jacket Metal Zipper', labelGu: 'લેધર જેકેટ મેટલ ચેઇન', target: 'services', query: 'Jacket Zipper Replacement' },
    { labelEn: 'School & Laptop Bag Repair', labelGu: 'સ્કૂલ અને લેપટોપ બેગ રિપેરિંગ', target: 'services', query: 'School & Laptop Bag Repair' },
    { labelEn: 'Trolley Suitcase Wheel & Zip', labelGu: 'ટ્રોલી સૂટકેસ વ્હીલ અને ચેઇન', target: 'services', query: 'Trolley Suitcase Repair' },
    { labelEn: 'Jeans Original Hem Fitting', labelGu: 'જીન્સ ઓરિજિનલ મોરી ફિટિંગ', target: 'services', query: 'Jeans Fitting & Alteration' },
    { labelEn: 'Shirt & Formal Pant Fitting', labelGu: 'શર્ટ અને પેન્ટ સ્લિમ ફિટિંગ', target: 'services', query: 'Shirt & Pant Fitting' },
    { labelEn: '15 Min Chain Runner Fix', labelGu: '૧૫ મિનિટમાં ચેઇન રનર ફિટિંગ', target: 'services', query: 'Express Chain & Slider Repair' },
  ];

  const handleTagClick = (itemQuery: string) => {
    soundManager.playHapticClick(520, 0.04);
    const msg = encodeURIComponent(
      language === 'gu'
        ? `નમસ્તે ક્રિષ્ના સિટકવર, મારે "${itemQuery}" વિશે માહિતી અને ભાવ જાણવા છે.`
        : `Hello Krishna Seat Cover, I searched for "${itemQuery}" and would like details and pricing.`
    );
    window.open(`https://wa.me/919429234262?text=${msg}`, '_blank');
  };

  return (
    <section id="faq" className="relative py-20 md:py-24 bg-[#FDFBF7] border-t border-[#1F1B16]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Popular Services & Combined Search Index (5 cols) */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
              <span className="w-5 h-px bg-[#8B4E24]" />
              <span>{language === 'gu' ? 'લોકપ્રિય સર્વિસ અને મોડેલ્સ' : 'Quick Service Directory'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1F1B16] tracking-tight font-display">
              {language === 'gu'
                ? 'તમામ બાઇક, બેગ અને ગારમેન્ટ રિપેરિંગ એક જ સ્થળે'
                : 'Everything Riders & Families Search For'}
            </h2>

            <p className="mt-3 text-sm text-[#5E554A] leading-relaxed">
              {language === 'gu'
                ? 'નીચેમાંથી તમારી જરૂરિયાત પર ક્લિક કરીને સીધો વ્હોટ્સએપ પર ભાવ પૂછો:'
                : 'Tap any popular specialty below to inquire directly on WhatsApp or verify turnaround:'}
            </p>

            {/* Clickable Service Keywords */}
            <div className="mt-6 flex flex-wrap gap-2">
              {quickSearchTags.map((tag) => (
                <button
                  key={tag.query}
                  onClick={() => handleTagClick(language === 'gu' ? tag.labelGu : tag.labelEn)}
                  className="group px-3 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#8B4E24] border border-[#1F1B16]/10 hover:border-[#8B4E24] text-xs font-medium text-[#1F1B16] hover:text-white transition-[background-color,color,border-color] duration-150 flex items-center gap-1.5 text-left"
                >
                  <Search className="w-3.5 h-3.5 text-[#8B4E24] group-hover:text-white transition-colors duration-150 shrink-0" strokeWidth={1.5} />
                  <span>{language === 'gu' ? tag.labelGu : tag.labelEn}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#EFE9DF] border border-[#1F1B16]/10 flex items-center justify-between gap-4">
              <div className="text-xs text-[#5E554A]">
                {language === 'gu'
                  ? 'યાદીમાં ન હોય તેવી બેગ કે બાઇક માટે ફોટો મોકલો'
                  : 'Need a custom repair not listed above?'}
              </div>
              <button
                onClick={() => handleTagClick('Custom Seat Cover / Bag Repair')}
                className="shrink-0 h-9 px-3.5 rounded-lg bg-[#1F1B16] hover:bg-[#8B4E24] text-white text-xs font-medium transition-colors duration-150 flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{language === 'gu' ? 'પૂછપરછ કરો' : 'Ask Us'}</span>
              </button>
            </div>
          </div>

          {/* Right: Interactive FAQ Accordion (7 cols) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
              <span className="w-5 h-px bg-[#8B4E24]" />
              <span>{language === 'gu' ? 'વારંવાર પૂછાતા પ્રશ્નો (FAQ)' : 'Frequently Asked Questions'}</span>
            </div>

            <div className="space-y-3 mt-1">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#FFFFFF] border border-[#1F1B16]/10 overflow-hidden shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
                  >
                    <button
                      onClick={() => {
                        soundManager.playHapticClick(460, 0.03);
                        setOpenIndex(isOpen ? -1 : idx);
                      }}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FDFBF7] transition-colors duration-150"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#1F1B16] font-display">
                        {language === 'gu' ? item.qGu : item.qEn}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8B4E24] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#5E554A] leading-relaxed seam-divider">
                        {language === 'gu' ? item.aGu : item.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
