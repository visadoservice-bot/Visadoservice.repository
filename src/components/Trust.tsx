import React from 'react';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Building2,
  FileCheck2
} from 'lucide-react';
import { siteConfig } from '../data/config';
import { googleRating, googleReviewCount } from '../data/reviews';
import { translations } from '../data/translations';
import { Reveal } from './ScrollReveal';
import { Language } from '../types';
import { Card } from './Card';
import { Ltr } from './Ltr';

interface TrustProps {
  currentLang: Language;
  onOpenConsultation?: () => void;
  onNavigateToSection?: (sectionId: string) => void;
}

export const Trust: React.FC<TrustProps> = ({
  currentLang,
  onOpenConsultation
}) => {
  const t = translations[currentLang].trust;

  return (
    <section id="trust" className="py-12 sm:py-16 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <Reveal direction="up" delay={0}>
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#003E92]" />
              <span>{t.sectionBadge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {t.sectionTitle}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {t.sectionDescription}
            </p>
          </div>
        </Reveal>

        {/* 4 Trust Pillars with unified Card architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Pillar 1: Adresse à Oran */}
          <Reveal direction="up" delay={0} className="flex flex-col h-full">
            <Card
              icon={Building2}
              badge={t.officeBadge}
              title={t.officeTitle}
              description={t.officeDescription}
              highlights={[
                <Ltr key="addr">{siteConfig.address}</Ltr>,
                t.officeHours
              ]}
              colorClass="blue"
              action={{
                label: t.officeCta,
                onClick: () => window.open(siteConfig.googleMapsShareUrl, '_blank')
              }}
            />
          </Reveal>

          {/* Pillar 2: Avis Clients Réels & Note Google Maps */}
          <Reveal direction="up" delay={60} className="flex flex-col h-full">
            <Card
              icon={ShieldCheck}
              badge={<><Ltr>{`${googleRating.toFixed(1)} / 5`}</Ltr> {t.reviewsRatingSuffix}</>}
              title={t.reviewsTitle}
              description={
                googleReviewCount !== null
                  ? `${googleReviewCount} ${t.reviewsDescriptionWithCount}`
                  : t.reviewsDescription
              }
              highlights={[
                t.reviewsHighlight1,
                t.reviewsHighlight2
              ]}
              colorClass="amber"
              action={{
                label: t.reviewsCta,
                onClick: () => window.open(siteConfig.googleMapsShareUrl, '_blank')
              }}
            />
          </Reveal>

          {/* Pillar 3: Contact Direct & Disponibilité Téléphonique / WhatsApp */}
          <Reveal direction="up" delay={120} className="flex flex-col h-full">
            <Card
              icon={Phone}
              badge={t.directBadge}
              title={t.directTitle}
              description={t.directDescription}
              highlights={[
                <Ltr key="phone">{siteConfig.phone}</Ltr>,
                t.directWhatsappLabel
              ]}
              highlightIcons={[Phone, MessageCircle]}
              colorClass="emerald"
              action={{
                label: t.directCta,
                onClick: () => window.open(`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent("Bonjour Visado Service, je souhaite avoir des renseignements sur vos services de voyage à Oran.")}`, '_blank')
              }}
            />
          </Reveal>

          {/* Pillar 4: Accompagnement Personnalisé & Services Complets */}
          <Reveal direction="up" delay={180} className="flex flex-col h-full">
            <Card
              icon={FileCheck2}
              badge={t.accompanimentBadge}
              title={t.accompanimentTitle}
              description={t.accompanimentDescription}
              highlights={[
                t.accompanimentHighlight1,
                t.accompanimentHighlight2,
                t.accompanimentHighlight3
              ]}
              colorClass="purple"
              action={onOpenConsultation ? {
                label: t.accompanimentCta,
                onClick: onOpenConsultation
              } : undefined}
            />
          </Reveal>

        </div>

      </div>
    </section>
  );
};
