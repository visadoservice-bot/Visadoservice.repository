export type Language = 'fr' | 'ar' | 'en';

export interface SiteConfig {
  name: string;
  tagline: string;
  websiteUrl?: string;
  agencyCity: string;
  address: string;
  postalCode: string;
  phone: string;
  phoneRaw: string;
  phoneSecondary?: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  emailSecondary?: string;
  adminEmails?: string[];
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  facebookName: string;
  facebookUrl: string;
  logoUrl: string;
  serviceZone: string;
  googleMapsEmbedUrl: string;
  googleMapsShareUrl: string;
  googleReviewsUrl?: string;
  openingHoursFr?: string;
  openingHoursAr?: string;
  openingHoursEn?: string;
  legalEntity?: {
    raisonSociale: string;
    registreCommerce: string;
    nif: string;
    directeurPublication: string;
    hebergeur: string;
    contactProcessor?: string;
  };
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  ctaText: string;
  ctaAction?: string;
}

export interface DestinationItem {
  id: string;
  number: string;
  name: string;
  city: string;
  country: string;
  tag: string;
  description: string;
  imageUrl: string;
  typicalDocuments: string[];
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface WhyUsPillar {
  title: string;
  description: string;
  iconName: string;
}

export interface TrustPillar {
  title: string;
  description: string;
  detail: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string; // Format ISO YYYY-MM-DD (ex: "2026-11-15")
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  visaType: string;
  profile?: string;
  message: string;
}
