import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, ExternalLink, Send, CheckCircle2, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { siteConfig, WHATSAPP_DEFAULT_MESSAGE } from '../data/config';
import { imagery } from '../data/imagery';
import { translations } from '../data/translations';
import { Reveal } from './ScrollReveal';
import { Language, ContactFormData } from '../types';
import { sendLeadNotification } from '../services/leadNotification';
import { Ltr } from './Ltr';
import {
  validateInquiryForm,
  hasFormErrors,
  FormFieldErrors
} from '../utils/validation';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    phone: '',
    email: '',
    destination: 'Espagne (BLS)',
    visaType: 'Visa Touristique (Court séjour)',
    profile: 'Salarié(e)',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const formDisplayedAtRef = useRef<number>(Date.now());
  const isSubmittingRef = useRef<boolean>(false);

  // Destinations & Services rapides
  const quickDestinations = [
    { label: '🇪🇸 Espagne (BLS)', value: 'Espagne (BLS)' },
    { label: '🇫🇷 France (Capago)', value: 'France (Capago)' },
    { label: '🇨🇦 Canada', value: 'Canada' },
    {
      label: currentLang === 'ar' ? '🇩🇿 حجز Air Algérie' : currentLang === 'en' ? '🇩🇿 Air Algérie Booking' : '🇩🇿 Billets Air Algérie',
      value: 'Billets Air Algérie'
    },
    {
      label: currentLang === 'ar' ? '✈️ تذاكر جميع الشركات' : currentLang === 'en' ? '✈️ All Airlines Flights' : '✈️ Billets Toutes Compagnies',
      value: 'Billets d\'avion (Toutes compagnies)'
    },
    {
      label: currentLang === 'ar' ? '🛡️ تأمين السفر' : currentLang === 'en' ? '🛡️ Travel Insurance' : '🛡️ Assurance Voyage',
      value: 'Assurance Voyage'
    },
  ];

  // Profils professionnels (critique pour les démarches en Algérie)
  const quickProfiles = [
    { label: currentLang === 'ar' ? '💼 موظف / أجير' : '💼 Salarié(e)', value: 'Salarié(e)' },
    { label: currentLang === 'ar' ? '🏬 تاجر / C20' : '🏬 Commerçant(e) (C20)', value: 'Commerçant(e) (C20)' },
    { label: currentLang === 'ar' ? '🩺 مهنة حرة' : '🩺 Profession libérale', value: 'Profession libérale' },
    { label: currentLang === 'ar' ? '🎓 طالب' : '🎓 Étudiant(e)', value: 'Étudiant(e)' },
    { label: currentLang === 'ar' ? '🧓 متقاعد' : '🧓 Retraité(e)', value: 'Retraité(e)' },
  ];

  const buildWhatsAppMessage = () => {
    return (
      `*Demande d'information & orientation voyage — Visado Service*\n\n` +
      `👤 *Nom & Prénom :* ${formData.fullName.trim() || 'Non précisé'}\n` +
      `📞 *Téléphone :* ${formData.phone.trim() || 'Non renseigné'}\n` +
      `📍 *Destination / Service :* ${formData.destination || 'Non précisée'}\n` +
      `💼 *Statut :* ${formData.profile || 'Non spécifié'}\n` +
      `✈️ *Prestation :* ${formData.visaType || 'Conseil & Accompagnement voyage'}\n` +
      (formData.message.trim() ? `💬 *Précisions :* ${formData.message.trim()}\n` : '') +
      `\n_Message envoyé depuis le site web Visado Service Oran_`
    );
  };

  const formattedWhatsAppText = encodeURIComponent(buildWhatsAppMessage());
  const customWhatsAppUrl = `https://wa.me/${siteConfig.whatsappRaw}?text=${formattedWhatsAppText}`;
  const defaultWhatsAppUrl = `https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;

  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Demande de devis - ${formData.fullName || 'Client'} (${formData.destination || 'Visa'})`
  )}&body=${encodeURIComponent(
    `Bonjour l'équipe Visado Service,\n\nVoici les détails de la demande envoyée depuis le site web :\n` +
    `- Nom : ${formData.fullName}\n` +
    `- Téléphone : ${formData.phone}\n` +
    `- Destination : ${formData.destination}\n` +
    `- Statut : ${formData.profile}\n` +
    `- Type de visa / service : ${formData.visaType}\n` +
    `- Précisions : ${formData.message || 'Aucun message'}\n\n` +
    `Envoyé depuis le site web Visado Service Oran (${siteConfig.address}).`
  )}`;

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;
    if (honeypot) return;

    const errors = validateInquiryForm(
      {
        fullName: formData.fullName,
        phone: formData.phone,
        message: formData.message
      },
      currentLang
    );

    if (hasFormErrors(errors)) {
      setFieldErrors(errors);
      setSubmitError(null);
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await sendLeadNotification({
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        destination: formData.destination,
        profile: formData.profile,
        visaType: formData.visaType,
        message: formData.message,
        source: 'Formulaire devis & contact (Bouton WhatsApp)',
        honeypot,
        formDisplayedAt: formDisplayedAtRef.current
      });

      if (result.success) {
        setIsSubmitted(true);
      } else {
        const msgs = t.formValidation;
        if (result.errorType === 'rate_limit') {
          setSubmitError(msgs.rateLimited);
        } else if (result.errorType === 'spam') {
          setSubmitError(msgs.tooFast);
        } else if (
          result.errorType === 'network' ||
          result.errorType === 'timeout'
        ) {
          setSubmitError(msgs.networkError);
        } else {
          setSubmitError(msgs.serverError);
        }
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <Reveal direction="up" delay={0}>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-700 bg-slate-100 border border-slate-200/80 px-3.5 py-1 rounded-full inline-block mb-3 shadow-2xs">
              {currentLang === 'ar' ? 'تواصل معنا' : 'Échanger avec nos conseillers'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {currentLang === 'ar' ? 'تحدث مع مستشار أو تفضل بزيارة مكاتبنا' : 'Parler à un conseiller ou nous rendre visite'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {currentLang === 'ar'
                ? 'فريقنا متاح لتوجيهكم، الإجابة على كافة استفساراتكم واستقبالكم في مكاتبنا بوهران.'
                : 'Notre équipe est à votre écoute pour vous conseiller, vous orienter et vous accueillir dans nos bureaux à Oran.'}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Coordonnées & Google Maps */}
          <Reveal direction="up" delay={0} className="lg:col-span-5">
            <div className="space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-[250ms] overflow-hidden">
              <h3 className="text-[19px] sm:text-[20px] font-extrabold text-slate-900 pb-3 border-b border-slate-100">
                {currentLang === 'ar' ? 'معلومات الاتصال المباشرة' : 'Coordonnées directes'}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Telephone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 text-[#002A79] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 font-medium block">
                      {currentLang === 'ar' ? 'الهاتف المباشر & الحجوزات' : 'Téléphone & Réservations'}
                    </span>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="font-bold text-slate-900 hover:text-[#002A79] hover:underline text-base inline-block tracking-tight"
                    >
                      <Ltr>{siteConfig.phone}</Ltr>
                    </a>
                    {siteConfig.phoneSecondary && (
                      <a
                        href={`tel:${siteConfig.phoneSecondary.replace(/\s+/g, '')}`}
                        className="text-xs text-slate-600 hover:text-slate-800 block mt-0.5"
                      >
                        <Ltr>{siteConfig.phoneSecondary}</Ltr> (Standard)
                      </a>
                    )}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 font-medium block">
                      {currentLang === 'ar' ? 'واتساب متاح 7/7' : 'Assistance WhatsApp'}
                    </span>
                    <a
                      href={defaultWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-900 hover:text-emerald-700 hover:underline text-sm inline-block"
                    >
                      <Ltr>{siteConfig.whatsapp}</Ltr>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 text-[#002A79] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 font-medium block">Email</span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-slate-800 hover:text-[#002A79] break-all block"
                    >
                      <Ltr>{siteConfig.email}</Ltr>
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 font-medium block">
                      {currentLang === 'ar' ? 'العنوان' : 'Adresse physique'}
                    </span>
                    <p className="font-semibold text-slate-800">
                      <Ltr>14, Rue Capitaine Hadri Mohamed, Oran</Ltr>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-200/80">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 font-medium block">
                      {currentLang === 'ar' ? 'أوقات العمل' : 'Horaires d\'ouverture'}
                    </span>
                    <p className="text-xs text-slate-800 font-semibold">
                      {t.contact.hoursValue || "Samedi – Jeudi : 09h00 – 17h00"}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Agency Storefront Real Photo */}
            <div className="rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-[250ms] mb-6">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-slate-100 overflow-hidden group">
                <img
                  src={imagery.realAgency.storefrontOran}
                  alt="Façade extérieure Visado Service Oran"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover scale-[1.24] origin-[25%_48%] group-hover:scale-[1.29] transition-transform duration-500 ease-out"
                  style={{ objectPosition: '20% 48%' }}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-xs text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-lg flex items-center gap-1.5 border border-white/10 shadow-xs max-w-[calc(100%-24px)] truncate">
                  <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="truncate">{currentLang === 'ar' ? 'المقر بالواجهة الخارجية' : 'Façade Extérieure de nos Bureaux'}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-1 rounded-md shadow-xs max-w-[calc(100%-24px)] truncate">
                  <Ltr>14 Rue Hadri Mohamed, Oran</Ltr>
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-[250ms]">
              <div className="p-3.5 sm:p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 truncate">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  <span className="truncate">Visado Service sur Google Maps</span>
                </span>
                <a
                  href={siteConfig.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline shrink-0"
                >
                  <span>Itinéraire</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="h-48 sm:h-56 md:h-64 lg:h-72 w-full bg-slate-200 relative">
                <iframe
                  title="Visado Service Google Maps"
                  src={siteConfig.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
              <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                <span className="text-xs text-slate-600 font-medium truncate">
                  📍 <Ltr>14, Rue Capitaine Hadri Mohamed, Oran</Ltr>
                </span>
                <a
                  href={siteConfig.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-2xs shrink-0 cursor-pointer active:scale-[0.98]"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            </div>
          </Reveal>

          {/* Right Column: High-Converting Express Quote Form */}
          <Reveal direction="up" delay={80} className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-9 shadow-sm hover:shadow-xl transition-all duration-[250ms] overflow-hidden">
              
              {!isSubmitted ? (
                <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-4 sm:space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                        <span>{currentLang === 'ar' ? 'تحدث مع مستشار' : 'Échanger avec un conseiller'}</span>
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-0.5 rounded-full">
                        <Zap className="w-3 h-3 text-slate-600" />
                        <span>{currentLang === 'ar' ? 'إجابة سريعة وتوجيه مباشر' : 'Conseil & Réponse rapide'}</span>
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {currentLang === 'ar'
                        ? 'اختر وجهتك وصفتك، ثم أرسل بياناتك للتواصل المباشر مع مستشارينا في وهران.'
                        : 'Précisez votre projet et vos coordonnées pour échanger rapidement avec un conseiller.'}
                    </p>
                  </div>

                  {/* 1. Quick Destination Selection */}
                  <div>
                    <label id="dest-label" className="block text-xs font-bold text-slate-800 mb-1.5">
                      {currentLang === 'ar' ? '1. الوجهة أو الخدمة المطلوبة *' : '1. Destination ou service souhaité *'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="group" aria-labelledby="dest-label">
                      {quickDestinations.map((dest) => {
                        const isSelected = formData.destination === dest.value;
                        return (
                          <button
                            type="button"
                            key={dest.value}
                            aria-pressed={isSelected}
                            onClick={() => setFormData({ ...formData, destination: dest.value })}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold text-start border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                              isSelected
                                ? 'bg-[#003E92] border-[#003E92] text-white shadow-xs'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {dest.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Applicant Profile */}
                  <div>
                    <label id="profile-label" className="block text-xs font-bold text-slate-800 mb-1.5">
                      {currentLang === 'ar' ? '2. صفتكم المهنية *' : '2. Votre statut professionnel *'}
                    </label>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2" role="group" aria-labelledby="profile-label">
                      {quickProfiles.map((prof) => {
                        const isSelected = formData.profile === prof.value;
                        return (
                          <button
                            type="button"
                            key={prof.value}
                            aria-pressed={isSelected}
                            onClick={() => setFormData({ ...formData, profile: prof.value })}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                              isSelected
                                ? 'bg-[#003E92] border-[#003E92] text-white shadow-xs'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {prof.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label htmlFor="contact-fullName" className="block text-xs font-bold text-slate-800 mb-1.5">
                        {currentLang === 'ar' ? 'الاسم واللقب *' : currentLang === 'en' ? 'Full Name *' : 'Nom et Prénom *'}
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        required
                        maxLength={80}
                        placeholder={t.contact.fullNamePlaceholder}
                        value={formData.fullName}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={fieldErrors.fullName ? 'contact-fullName-error' : undefined}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (fieldErrors.fullName) {
                            setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        className={`w-full px-3.5 py-3 text-base sm:text-sm bg-slate-50/70 border rounded-xl focus:bg-white focus:ring-3 focus-visible:outline-none text-slate-900 transition-all placeholder:text-slate-500 ${
                          fieldErrors.fullName
                            ? 'border-red-500 focus:border-red-600 focus:ring-red-100'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p id="contact-fullName-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-800 mb-1.5">
                        {currentLang === 'ar' ? 'رقم الهاتف (واتساب) *' : currentLang === 'en' ? 'Phone Number (WhatsApp) *' : 'Numéro de téléphone *'}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder={t.contact.phonePlaceholder}
                        value={formData.phone}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (fieldErrors.phone) {
                            setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        className={`w-full px-3.5 py-3 text-base sm:text-sm bg-slate-50/70 border rounded-xl focus:bg-white focus:ring-3 focus-visible:outline-none text-slate-900 transition-all placeholder:text-slate-500 ${
                          fieldErrors.phone
                            ? 'border-red-500 focus:border-red-600 focus:ring-red-100'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p id="contact-phone-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 4. Optional message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-slate-800 mb-1.5">
                      {currentLang === 'ar' ? 'سؤال أو تفاصيل إضافية (اختياري)' : currentLang === 'en' ? 'Questions or details (optional)' : 'Précisions ou questions (facultatif)'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={2}
                      maxLength={1000}
                      placeholder={t.contact.messagePlaceholder}
                      value={formData.message}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (fieldErrors.message) {
                          setFieldErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm bg-slate-50/70 border rounded-xl focus:bg-white focus:ring-3 focus-visible:outline-none text-slate-900 transition-all resize-none placeholder:text-slate-500 ${
                        fieldErrors.message
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-100'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot anti-spam field (hidden from users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-hp">Ne pas remplir</label>
                    <input
                      id="contact-hp"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Error Notification Banner if submission fails */}
                  {submitError && (
                    <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs space-y-2">
                      <p className="font-semibold">{submitError}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={customWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-lg text-xs inline-flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>{t.contact.continueWhatsApp}</span>
                        </a>
                        <a
                          href={`tel:${siteConfig.phoneRaw}`}
                          className="px-3 py-1.5 bg-[#003E92] hover:bg-[#002D6B] text-white font-bold rounded-lg text-xs inline-flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <Ltr>{siteConfig.phone}</Ltr>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* 5. Primary CTA Action - Opens WhatsApp with prefilled data */}
                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1da851] text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-2xl shadow-md shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                        isSubmitting ? 'opacity-70 cursor-wait' : 'cursor-pointer'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{currentLang === 'ar' ? 'جاري الإرسال...' : 'Transmission en cours...'}</span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                          <span>{currentLang === 'ar' ? 'تحدث مع مستشار عبر واتساب' : 'Échanger avec un conseiller sur WhatsApp'}</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center pt-1.5">
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-2 border border-slate-200 transition-all active:scale-[0.98]"
                      >
                        <Phone className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                        <Ltr>{siteConfig.phone}</Ltr>
                        <span className="text-[11px] text-slate-600 font-medium">({currentLang === 'ar' ? 'اتصال مباشر' : 'Appel direct'})</span>
                      </a>
                    </div>
                  </div>

                  {/* Reassurance Micro-Copy */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 flex-wrap gap-2">
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{currentLang === 'ar' ? 'بياناتكم محمية وسرية 100%' : 'Données confidentielles'}</span>
                    </span>
                    <span>{currentLang === 'ar' ? 'استشارة مجانية وبدون التزام' : '0% engagement • Devis gratuit'}</span>
                    <span className="text-slate-600">📍 <Ltr>14 Rue Hadri, Oran</Ltr></span>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs ring-8 ring-emerald-50">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {currentLang === 'ar' ? 'تم تجهيز طلبكم بنجاح !' : 'Demande prête à être transmise !'}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                      {currentLang === 'ar'
                        ? 'تفضلوا ببدء المحادثة المباشرة عبر واتساب أو الاتصال بنا هاتفياً لمتابعة طلبكم فوراً :'
                        : 'Vous pouvez échanger directement sur WhatsApp ou nous contacter par téléphone pour un traitement immédiat :'}
                    </p>
                  </div>

                  {/* Direct Action Link on Success */}
                  <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={customWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1da851] text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl shadow-xs inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>{t.contact.continueWhatsApp}</span>
                    </a>

                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="bg-[#003E92] hover:bg-[#002D6B] active:bg-[#002458] text-white font-semibold text-xs sm:text-sm py-3.5 px-5 rounded-xl shadow-xs inline-flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>
                        {currentLang === 'ar' ? (
                          <>اتصال : <Ltr>{siteConfig.phone}</Ltr></>
                        ) : (
                          <>Appeler le <Ltr>{siteConfig.phone}</Ltr></>
                        )}
                      </span>
                    </a>
                  </div>

                  {/* Reassurance channels box */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-md mx-auto text-xs text-start space-y-2">
                    <div className="font-bold text-slate-900 pb-1.5 border-b border-slate-200">
                      {currentLang === 'ar' ? 'بيانات التواصل الرسمية :' : 'Coordonnées directes Visado Service :'}
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>📱 WhatsApp :</span>
                      <strong className="text-emerald-700"><Ltr>{siteConfig.phone}</Ltr></strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>✉️ Email :</span>
                      <strong className="text-blue-600"><Ltr>{siteConfig.email}</Ltr></strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>📍 Adresse :</span>
                      <Ltr>14, Rue Hadri Mohamed, Oran</Ltr>
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFieldErrors({});
                        setSubmitError(null);
                        formDisplayedAtRef.current = Date.now();
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          destination: 'Espagne (BLS)',
                          visaType: 'Visa Touristique (Court séjour)',
                          profile: 'Salarié(e)',
                          message: ''
                        });
                      }}
                      className="py-2.5 px-4 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                      {currentLang === 'ar' ? 'طلب استشارة جديدة' : 'Remplir une autre demande'}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
