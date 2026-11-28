import { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  name: "Visado Service",
  tagline: "Services liés au voyage, assistance aux démarches et réservations à Oran",
  websiteUrl: "https://www.visadoservice.online/",
  agencyCity: "Oran, Algérie",
  address: "14, Rue Capitaine Hadri Mohamed, Oran",
  postalCode: "31000",
  phone: "+213 557 42 67 84",
  phoneRaw: "+213557426784",
  phoneSecondary: "+213 555 77 84 60",
  whatsapp: "+213 557 42 67 84",
  whatsappRaw: "213557426784",
  email: "visado273@gmail.com",
  adminEmails: ["visado273@gmail.com"],
  instagramHandle: "@visadoservice",
  instagramUrl: "https://www.instagram.com/visadoservice",
  tiktokHandle: "@visadoservice",
  tiktokUrl: "https://www.tiktok.com/@visadoservice",
  facebookName: "Visado Service",
  facebookUrl: "https://www.facebook.com/visadoservice",
  logoUrl: "/images/LOGO.png",
  serviceZone: "Oran & Algérie",
  // Interactive Google Maps centered on official Visado service visa profile in Oran
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.957582299863!2d-0.6432667!3d35.704193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7e89271254e3c1%3A0xc66ecc6e44e7a3aa!2sVisado%20service%20visa!5e0!3m2!1sfr!2sdz!4v1710000000000!5m2!1sfr!2sdz",
  googleMapsShareUrl: "https://maps.app.goo.gl/PUcAubAdHqLz2p5D6",
  googleReviewsUrl: "https://g.page/r/Caqj50RuzG7GEAE/review",
  openingHoursFr: "Samedi – Jeudi : 09h00 – 17h00",
  openingHoursAr: "السبت – الخميس : 09:00 – 17:00",
  openingHoursEn: "Saturday – Thursday: 09:00 AM – 05:00 PM",
  legalEntity: {
    raisonSociale: "Visado Service",
    registreCommerce: "[À RENSEIGNER : N° RC]", // Champ réservé pour le numéro de Registre de Commerce
    nif: "[À RENSEIGNER : NIF / NIS]", // Champ réservé pour l'identifiant fiscal
    directeurPublication: "[À RENSEIGNER : Nom du responsable]", // Champ réservé pour le responsable de publication
    hebergeur: "Vercel Inc., 340 S Lemon Ave #1142 Walnut, CA 91789, USA",
    contactProcessor: "FormSubmit (service sécurisé de transmission d'e-mails sans stockage de base de données)"
  }
};

export const WHATSAPP_DEFAULT_MESSAGE = "Bonjour Visado Service, je souhaite avoir des informations sur vos services de voyage.";
export const WHATSAPP_CONSULTANT_MESSAGE = "Bonjour Visado Service, je souhaite échanger avec un conseiller concernant mes démarches et services de voyage.";
