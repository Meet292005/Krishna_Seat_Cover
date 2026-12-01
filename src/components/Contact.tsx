import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Clock,
  MapPin,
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
  const contactPhoneDisplay = '+91 9429****** / +91 9173******';
  const mapsShareUrl = 'https://maps.app.goo.gl/jL24mFCouG2R4CNE7';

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
    window.open(mapsShareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#EFE9DF] border-t border-[#1F1B16]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8B4E24] mb-3">
            <span className="w-5 h-px bg-[#8B4E24]" />
            <span>{t.tag}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1B16] tracking-tight font-display">
            {t.heading}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5E554A] leading-relaxed">
            {t.subheading}
          </p>

          <div className="mt-4 text-lg sm:text-xl font-semibold text-[#8B4E24] font-gujarati">
            {t.shopNameGu}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Contact Cards & Map Preview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp Card */}
              <button
                onClick={() => {
                  soundManager.playHapticClick(650, 0.05);
                  window.open('https://wa.me/919429234262', '_blank');
                }}
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#16A34A]/30 hover:border-[#16A34A] text-left transition-colors duration-150 shadow-[0_1px_3px_rgba(31,27,22,0.05)]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] flex items-center justify-center text-[#15803D]">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-medium text-[#15803D]">
                    {language === 'gu' ? 'ચાલુ છે →' : 'Online →'}
                  </span>
                </div>
                <div className="mt-3 text-xs text-[#5E554A] font-medium">
                  {t.whatsappTitle}
                </div>
                <div className="text-sm sm:text-base font-semibold text-[#1F1B16] mt-0.5 font-mono tabular-nums">
                  {contactPhonePrimary}
                </div>
                <div className="text-xs text-[#15803D] mt-1 font-medium">
                  {language === 'gu' ? 'તુરંત જવાબ મેળવો' : 'Tap to chat instantly'}
                </div>
              </button>

              {/* Call Card */}
              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 text-left shadow-[0_1px_3px_rgba(31,27,22,0.05)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#EFE9DF] flex items-center justify-center text-[#8B4E24]">
                      <Phone className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <button
                      onClick={handleCopyPhone}
                      className="text-xs font-medium text-[#5E554A] hover:text-[#1F1B16] transition-colors duration-150 flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#EFE9DF]"
                      title="Copy phone numbers"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" strokeWidth={1.5} />
                          <span className="text-[#15803D]">{language === 'gu' ? 'કોપી થયું' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>{language === 'gu' ? 'કોપી' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 text-xs text-[#5E554A] font-medium">
                    {t.phoneTitle}
                  </div>
                  <div className="text-sm font-semibold text-[#1F1B16] mt-0.5 font-mono tabular-nums">
                    {contactPhoneDisplay}
                  </div>
                </div>

                <div className="mt-3 pt-3 seam-divider grid grid-cols-2 gap-2">
                  <button
                    onClick={handleCallPrimary}
                    className="h-9 px-2 rounded-lg bg-[#EFE9DF] hover:bg-[#8B4E24] text-xs font-medium text-[#1F1B16] hover:text-white transition-colors duration-150 flex items-center justify-center gap-1.5 font-mono tabular-nums"
                    title="Call +91 9429******"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    <span>9429******</span>
                  </button>
                  <button
                    onClick={handleCallSecondary}
                    className="h-9 px-2 rounded-lg bg-[#EFE9DF] hover:bg-[#8B4E24] text-xs font-medium text-[#1F1B16] hover:text-white transition-colors duration-150 flex items-center justify-center gap-1.5 font-mono tabular-nums"
                    title="Call +91 9173******"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    <span>9173******</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_3px_rgba(31,27,22,0.05)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#EFE9DF] flex items-center justify-center shrink-0 text-[#8B4E24]">
                <Clock className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-xs font-medium text-[#8B4E24]">
                  {t.hoursTitle}
                </div>
                <div className="text-base font-semibold text-[#1F1B16] mt-0.5">
                  {t.hoursText}
                </div>
                <div className="text-xs sm:text-sm text-[#5E554A] mt-1">
                  {language === 'gu'
                    ? 'સોમવાર થી રવિવાર — સાતેય દિવસ નિયમિત સેવા ઉપલબ્ધ છે.'
                    : 'Monday through Sunday — Regular services open all 7 days.'}
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_3px_rgba(31,27,22,0.05)]">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EFE9DF] flex items-center justify-center shrink-0 text-[#8B4E24]">
                    <MapPin className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#8B4E24]">
                      {t.addressTitle}
                    </div>
                    <div className="text-sm font-semibold text-[#1F1B16] mt-0.5">
                      {t.addressValue}
                    </div>
                    <div className="text-xs text-[#5E554A] mt-1 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-[#8B4E24] shrink-0" strokeWidth={1.5} />
                      <span>{t.addressHint}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleOpenMaps}
                  className="shrink-0 h-9 px-3.5 rounded-lg bg-[#EFE9DF] hover:bg-[#E7DFD2] text-[#1F1B16] text-xs font-medium flex items-center gap-1.5 transition-colors duration-150 self-start"
                >
                  <span>{t.mapsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Interactive Live Google Map Embed */}
              <div className="mt-5 rounded-xl overflow-hidden border border-[#1F1B16]/15 bg-[#FDFBF7]">
                <iframe
                  title="Krishna Seat Cover & Bag Repairing — Dipali Chowk, Bortalav, Bhavnagar"
                  src="https://maps.google.com/maps?q=21.7572235,72.1149032&z=17&output=embed"
                  className="w-full h-60 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="px-4 py-3 bg-[#FDFBF7] border-t border-[#1F1B16]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs text-[#5E554A]">
                    <span className="font-semibold text-[#1F1B16]">KRISHNA BAG • </span>
                    {language === 'gu'
                      ? 'દીપાલી ચોક, બોરતળાવ, ભાવનગર'
                      : 'Dipali Chowk, Bortalav, Bhavnagar'}
                  </div>
                  <a
                    href={mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playHapticClick(500, 0.04)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B4E24] hover:text-[#542E15] transition-colors duration-150"
                  >
                    <span>
                      {language === 'gu'
                        ? 'ગૂગલ મેપ્સ એપમાં રસ્તો જુઓ'
                        : 'Get Directions on Google Maps'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#1F1B16]/10 shadow-[0_1px_3px_rgba(31,27,22,0.05)]">
            <h3 className="text-xl font-semibold text-[#1F1B16] font-display flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#8B4E24]" strokeWidth={1.5} />
              <span>{t.formTitle}</span>
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={language === 'gu' ? 'દા.ત. રમેશભાઈ પટેલ' : 'e.g. Ramesh Patel'}
                  className="w-full h-10 px-3.5 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/15 text-[#1F1B16] placeholder-[#7B7266]/70 text-sm focus:outline-none focus:border-[#8B4E24] transition-colors duration-150"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 9429******"
                  className="w-full h-10 px-3.5 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/15 text-[#1F1B16] placeholder-[#7B7266]/70 text-sm focus:outline-none focus:border-[#8B4E24] transition-colors duration-150 font-mono tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                  {t.serviceLabel}
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#8B4E24] transition-colors duration-150"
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
                <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                  {t.messageLabel}
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={language === 'gu' ? 'બાઇકનું નામ અથવા શું કામ કરાવવું છે તે જણાવો' : 'Mention your bike model or what repair is needed'}
                  className="w-full p-3.5 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/15 text-[#1F1B16] placeholder-[#7B7266]/70 text-sm focus:outline-none focus:border-[#8B4E24] transition-colors duration-150 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 px-5 rounded-lg bg-[#8B4E24] hover:bg-[#6E3D1B] active:scale-[0.98] text-white text-sm font-medium transition-[background-color,transform] duration-150 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                <span>{t.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
