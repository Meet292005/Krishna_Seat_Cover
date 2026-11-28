import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Clock, 
  MapPin, 
  Sparkles, 
  Send, 
  Check, 
  Copy, 
  ExternalLink,
  AlertCircle 
} from 'lucide-react';
import { soundManager } from '../utils/audio';

interface ContactProps {
  language: 'en' | 'gu';
  t: {
    tag: string;
    heading: string;
    subheading: string;
    shopName: string;
    shopNameGu: string;
    hoursTitle: string;
    hoursText: string;
    phoneTitle: string;
    phoneValue: string;
    phoneHint: string;
    whatsappTitle: string;
    whatsappValue: string;
    addressTitle: string;
    addressValue: string;
    addressHint: string;
    mapsBtn: string;
    formTitle: string;
    nameLabel: string;
    phoneLabel: string;
    serviceLabel: string;
    messageLabel: string;
    submitBtn: string;
  };
}

export const Contact: React.FC<ContactProps> = ({ language, t }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Motorcycle Seat Cover',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  // Dedicated verified mobile and WhatsApp numbers (last 6 digits masked for privacy)
  const contactPhonePrimary = '+91 9429******';
  const contactPhoneSecondary = '+91 9173******';
  const contactPhoneDisplay = '+91 9429****** / +91 9173******';
  const addressPlaceholder = 'Main Market Road, Near Town Station, Gujarat, India';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playHapticClick(700, 0.06);

    const text = 
      language === 'gu'
        ? `*ક્રિષ્ના સિટકવર વેબસાઇટ પૂછપરછ*%0A%0A` +
          `*નામ:* ${formData.name || 'ગ્રાહક'}%0A` +
          `*મોબાઇલ:* ${formData.phone || 'N/A'}%0A` +
          `*સેવા:* ${formData.service}%0A` +
          `*વિગત:* ${formData.message || 'મારે કામ વિશે વાત કરવી છે.'}`
        : `*Krishna Seat Cover Website Inquiry*%0A%0A` +
          `*Name:* ${formData.name || 'Customer'}%0A` +
          `*Mobile:* ${formData.phone || 'N/A'}%0A` +
          `*Service Needed:* ${formData.service}%0A` +
          `*Details:* ${formData.message || 'I would like to inquire about this service.'}`;

    window.open(`https://wa.me/919429234262?text=${text}`, '_blank');
  };

  const handleCallPrimary = () => {
    soundManager.playHapticClick(500, 0.04);
    window.location.href = `tel:+919429234262`;
  };

  const handleCallSecondary = () => {
    soundManager.playHapticClick(500, 0.04);
    window.location.href = `tel:+919173774877`;
  };

  const handleCopyPhone = () => {
    soundManager.playHapticClick(450, 0.03);
    navigator.clipboard.writeText(contactPhoneDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenMaps = () => {
    soundManager.playHapticClick(500, 0.04);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Krishna Seat Cover Gujarat')}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-[#080706] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#9E5E32]/12 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#120E0C]/90 border border-[#C58A55]/35 mb-4 shadow-xl shadow-black/50">
            <Sparkles className="w-3.5 h-3.5 text-[#D89B62]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E5D4] uppercase">
              {t.tag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A89C91] leading-relaxed">
            {t.subheading}
          </p>

          <div className="mt-4 text-xl sm:text-2xl font-bold text-[#F3E5D4] font-gujarati">
            {t.shopNameGu}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info Cards & Map Preview (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quick Action Bar (WhatsApp + Call) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp Button */}
              <button
                onClick={() => {
                  soundManager.playHapticClick(650, 0.05);
                  window.open('https://wa.me/919429234262', '_blank');
                }}
                className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 to-[#120E0C] border border-emerald-500/40 hover:border-emerald-400 text-left transition-all duration-300 group shadow-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
                    {language === 'gu' ? 'ચાલુ છે →' : 'Online →'}
                  </span>
                </div>
                <div className="mt-3 text-xs text-[#A89C91] font-medium">
                  {t.whatsappTitle}
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-0.5 font-mono">
                  {contactPhonePrimary}
                </div>
                <div className="text-[11px] text-emerald-400/90 mt-1 flex items-center gap-1">
                  <span>●</span>
                  <span>{language === 'gu' ? 'તુરંત જવાબ મેળવો' : 'Tap to chat instantly'}</span>
                </div>
              </button>

              {/* Call Button */}
              <div className="p-5 rounded-2xl bg-[#120E0C]/90 border border-[#C58A55]/30 hover:border-[#D89B62]/60 text-left transition-all duration-300 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#9E5E32]/20 border border-[#D89B62]/40 flex items-center justify-center text-[#D89B62]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <button
                      onClick={handleCopyPhone}
                      className="text-[11px] font-mono text-[#A89C91] hover:text-white transition-colors flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 border border-white/5"
                      title="Copy phone numbers"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">{language === 'gu' ? 'કોપી થયું' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{language === 'gu' ? 'કોપી' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 text-xs text-[#A89C91] font-medium">
                    {t.phoneTitle}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5 font-mono">
                    {contactPhoneDisplay}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/5 grid grid-cols-2 gap-2">
                  <button
                    onClick={handleCallPrimary}
                    className="py-1.5 px-2 rounded-lg bg-[#1A1411] hover:bg-[#9E5E32] text-[11px] font-semibold text-[#F3E5D4] hover:text-white transition-all text-center border border-[#C58A55]/30 truncate"
                    title="Call +91 9429******"
                  >
                    📞 9429******
                  </button>
                  <button
                    onClick={handleCallSecondary}
                    className="py-1.5 px-2 rounded-lg bg-[#1A1411] hover:bg-[#9E5E32] text-[11px] font-semibold text-[#F3E5D4] hover:text-white transition-all text-center border border-[#C58A55]/30 truncate"
                    title="Call +91 9173******"
                  >
                    📞 9173******
                  </button>
                </div>
              </div>
            </div>

            {/* Business Hours Banner */}
            <div className="p-6 rounded-2xl bg-[#120E0C]/90 border border-[#C58A55]/30 shadow-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#9E5E32]/20 border border-[#D89B62]/30 flex items-center justify-center shrink-0 text-[#D89B62]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#D89B62] tracking-wide">
                  {t.hoursTitle}
                </div>
                <div className="text-base font-bold text-white mt-0.5">
                  {t.hoursText}
                </div>
                <div className="text-xs text-[#A89C91] mt-1">
                  {language === 'gu'
                    ? 'સોમવાર થી રવિવાર — સાતેય દિવસ નિયમિત સેવા ઉપલબ્ધ છે.'
                    : 'Monday through Sunday — Regular services open all 7 days.'}
                </div>
              </div>
            </div>

            {/* Google Maps Location Card */}
            <div className="p-6 rounded-3xl bg-[#120E0C]/90 border border-[#C58A55]/30 shadow-2xl overflow-hidden relative">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#9E5E32]/20 border border-[#D89B62]/30 flex items-center justify-center shrink-0 text-[#D89B62]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#D89B62] tracking-wide">
                      {t.addressTitle}
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {addressPlaceholder}
                    </div>
                    <div className="text-xs text-[#A89C91] mt-1 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-[#D89B62]" />
                      <span>{t.addressHint}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleOpenMaps}
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-[#1A1411] border border-[#C58A55]/35 hover:border-[#D89B62] text-[#F3E5D4] hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>{t.mapsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Styled Mockup Map Canvas Area */}
              <div className="mt-6 h-48 w-full rounded-2xl bg-[#080706] border border-[#C58A55]/20 relative overflow-hidden flex items-center justify-center group cursor-pointer" onClick={handleOpenMaps}>
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#C58A55_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-[#9E5E32]/30 border border-[#D89B62] flex items-center justify-center mx-auto mb-2 text-[#F3E5D4] shadow-[0_0_25px_rgba(216,155,98,0.4)] animate-bounce">
                    <MapPin className="w-6 h-6 text-[#D89B62]" />
                  </div>
                  <div className="text-xs font-bold text-white font-display">
                    KRISHNA SEAT COVER & BAG REPAIRING
                  </div>
                  <div className="text-[11px] text-[#A89C91] mt-0.5">
                    {language === 'gu'
                      ? 'દુકાનની સાચી લોકેશન ગૂગલ મેપ્સ પર શોધવા અહીં ક્લિક કરો'
                      : 'Click to open coordinates & route navigation on Google Maps'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Direct WhatsApp Inquiry Form (5 cols) */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#120E0C]/95 border border-[#C58A55]/35 shadow-2xl">
            <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#D89B62]" />
              <span>{t.formTitle}</span>
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#F3E5D4] mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={language === 'gu' ? 'દા.ત. રમેશભાઈ પટેલ' : 'e.g. Ramesh Patel'}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080706] border border-[#C58A55]/25 text-white placeholder-[#A89C91]/40 text-xs focus:outline-none focus:border-[#D89B62] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F3E5D4] mb-1.5">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 9429******"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080706] border border-[#C58A55]/25 text-white placeholder-[#A89C91]/40 text-xs focus:outline-none focus:border-[#D89B62] transition-colors font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F3E5D4] mb-1.5">
                  {t.serviceLabel}
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080706] border border-[#C58A55]/25 text-white text-xs focus:outline-none focus:border-[#D89B62] transition-colors"
                >
                  <option value="Motorcycle Seat Cover">01. Motorcycle Seat Cover / મોટરસાઇકલ સીટ કવર</option>
                  <option value="Bag Repairing">02. Bag Repairing / બેગ રિપેરિંગ</option>
                  <option value="Chain Repairing">03. Chain Repairing / ચેઈન રિપેરિંગ</option>
                  <option value="Shirt Fitting">04. Shirt Fitting / શર્ટ ફિટિંગ</option>
                  <option value="Pant Fitting">05. Pant Fitting / પેન્ટ ફિટિંગ</option>
                  <option value="Jeans Fitting">06. Jeans Fitting / જીન્સ ફિટિંગ</option>
                  <option value="Jacket Chain / New Chain">07. Jacket Chain / જેકેટ ચેઇન</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F3E5D4] mb-1.5">
                  {t.messageLabel}
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={language === 'gu' ? 'બાઇકનું નામ અથવા શું કામ કરાવવું છે તે જણાવો...' : 'Mention your bike model or what repair is needed...'}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080706] border border-[#C58A55]/25 text-white placeholder-[#A89C91]/40 text-xs focus:outline-none focus:border-[#D89B62] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#9E5E32] via-[#B97542] to-[#D89B62] hover:shadow-[0_0_25px_rgba(216,155,98,0.45)] text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
