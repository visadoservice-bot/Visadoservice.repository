import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { AgencyMediaShowcase } from './components/AgencyMediaShowcase';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ShareWidget } from './components/ShareWidget';
import { MobileBottomBar } from './components/MobileBottomBar';
import { ConsultationModal } from './components/ConsultationModal';
import { LegalNoticeModal } from './components/LegalNoticeModal';
import { Language } from './types';
import { translations } from './data/translations';

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ar';
  
  try {
    // 1. Honor explicit ?lang= URL query parameter if present (SEO hreflang & shared links)
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get('lang')?.toLowerCase();
    if (paramLang === 'fr' || paramLang === 'ar' || paramLang === 'en') {
      return paramLang;
    }
  } catch (e) {
    // Fallback gracefully on restricted environments
  }

  // 2. Par défaut en arabe ('ar') pour tous les visiteurs
  return 'ar';
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(getInitialLanguage);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
  };

  // Ensure no stale service workers or caches lock users into outdated assets
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister();
        }
      }).catch(() => {});
    }
    if ('caches' in window) {
      caches.keys().then((names) => {
        for (const name of names) {
          caches.delete(name);
        }
      }).catch(() => {});
    }
  }, []);

  // Synchronize document language, text direction (RTL for Arabic), URL query param, SEO metadata & dynamic FAQ JSON-LD.
  // Note: Les aperçus de partage sur WhatsApp/Facebook lisent uniquement le HTML statique (en arabe par défaut) sans exécuter JS.
  useEffect(() => {
    const isRtl = currentLang === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;

    const baseUrl = 'https://www.visadoservice.online/';
    const canonicalUrl =
      currentLang === 'ar' ? baseUrl : `${baseUrl}?lang=${currentLang}`;

    // Sync browser URL without reloading (preserve other query params and hash)
    try {
      const currentUrl = new URL(window.location.href);
      if (currentLang === 'ar') {
        currentUrl.searchParams.delete('lang');
      } else {
        currentUrl.searchParams.set('lang', currentLang);
      }
      const nextRelativeUrl = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;
      const existingRelativeUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextRelativeUrl !== existingRelativeUrl) {
        window.history.replaceState({}, '', nextRelativeUrl);
      }
    } catch {
      // Ignore in restricted environments
    }

    // Create or update <link rel="canonical">
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const setMetaTag = (selector: string, attrName: 'name' | 'property', attrValue: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const localeMap: Record<Language, string> = {
      ar: 'ar_DZ',
      fr: 'fr_FR',
      en: 'en_US'
    };

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', localeMap[currentLang]);

    const t = translations[currentLang];
    if (t?.meta?.title) {
      document.title = t.meta.title;
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', t.meta.title);
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', t.meta.title);
    }
    if (t?.meta?.description) {
      setMetaTag('meta[name="description"]', 'name', 'description', t.meta.description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', t.meta.description);
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', t.meta.description);
    }

    // Dynamic FAQPage JSON-LD aligned with active language (never emit Review / AggregateRating)
    if (t?.faq?.items?.length) {
      let faqScript = document.getElementById('faq-jsonld') as HTMLScriptElement | null;
      if (!faqScript) {
        faqScript = document.createElement('script');
        faqScript.id = 'faq-jsonld';
        faqScript.type = 'application/ld+json';
        document.head.appendChild(faqScript);
      }
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        inLanguage: currentLang,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      };
      faqScript.textContent = JSON.stringify(faqSchema);
    }
  }, [currentLang]);

  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-white text-[#202124] ${currentLang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      
      {/* 1. En-tête / Header (Style Google Sites / Profil Entreprise) */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* 1.5 Barre promotionnelle animée (Offres vacances de fin d'année) */}
      <AnnouncementBar
        currentLang={currentLang}
        onNavigateToServices={() => handleNavigateToSection('services')}
      />

      {/* Main Single Page Content */}
      <main>
        {/* 2. Bannière principale / Hero */}
        <Hero
          currentLang={currentLang}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
          onExploreServices={() => handleNavigateToSection('services')}
        />

        {/* 2.5 Section de confiance & Proximité (Agence physique Oran, Avis Google, Contact direct) */}
        <Trust
          currentLang={currentLang}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
          onNavigateToSection={handleNavigateToSection}
        />

        {/* 3. Services (Grille 4 services épurés) */}
        <Services
          currentLang={currentLang}
          onNavigateToSection={handleNavigateToSection}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 4. Pourquoi nous choisir / À propos (Rapidité, Simplicité, Support, Prix transparents) */}
        <WhyUs 
          currentLang={currentLang} 
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 5. Galerie Photos & Vidéos authentiques (Locaux à Oran, Visas délivrés, Billetterie) */}
        <AgencyMediaShowcase
          currentLang={currentLang}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 6. Foire Aux Questions (FAQ Accordéon) */}
        <FAQ 
          currentLang={currentLang} 
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 7. Formulaire de contact / Devis & Carte Google Maps */}
        <ContactSection currentLang={currentLang} />

        {/* 8. Témoignages & Avis Clients réels (Juste avant le Footer) */}
        <Testimonials
          currentLang={currentLang}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />
      </main>

      {/* 9. Pied de page / Footer */}
      <Footer 
        currentLang={currentLang} 
        onOpenLegalModal={() => setIsLegalModalOpen(true)}
      />

      {/* Bouton WhatsApp Flottant sur Desktop */}
      <WhatsAppFloat currentLang={currentLang} />

      {/* Widget discret de partage & avis Google Maps */}
      <ShareWidget currentLang={currentLang} />

      {/* Barre CTA Fixe Mobile (WhatsApp / Appeler / Prendre RDV) */}
      <MobileBottomBar
        currentLang={currentLang}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Modal Devis / Consultation */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        currentLang={currentLang}
      />

      {/* Modal Mentions Légales & Politique de Confidentialité */}
      <LegalNoticeModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        currentLang={currentLang}
      />

    </div>
  );
}
