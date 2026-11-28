export const translations = {
  fr: {
    meta: {
      title: "Visado Service | Services de Voyage, Conseils & Réservations à Oran",
      description: "Visado Service : services liés au voyage à Oran (14 Rue Hadri Mohamed). Réservations de vols, démarches de visa Schengen & Canada, conseils et accompagnement personnalisé."
    },
    nav: {
      home: "Accueil",
      services: "Services",
      europe: "Europe",
      canada: "Canada",
      approach: "Notre approche",
      whyUs: "Pourquoi nous",
      faq: "FAQ",
      contact: "Contact",
      speakToAdvisor: "Parler à un conseiller",
      menu: "Menu",
      close: "Fermer"
    },
    hero: {
      smallLabel: "VISADO SERVICE — ORAN",
      title: "Expertise et professionnalisme pour vous accompagner dans vos voyages.",
      subtitle: "À Oran pour vous orienter, assister vos réservations et vous accompagner avec rigueur dans vos démarches de voyage, en toute transparence.",
      ctaPrimary: "Parler à un conseiller",
      ctaSecondary: "Découvrir nos services",
      scrollPrompt: "DÉCOUVRIR NOS SERVICES"
    },
    intro: {
      overline: "VOTRE AGENCE DE CONSEIL & ASSISTANCE VOYAGE",
      heading: "Plus qu'une démarche.\nUn véritable projet de voyage.",
      paragraph1: "Chez Visado Service, nous savons qu'un voyage représente bien plus qu'une simple formalité. C'est le début d'un projet, d'une découverte ou de retrouvailles importantes.",
      paragraph2: "Notre équipe vous accueille au cœur d'Oran pour vous écouter, vous conseiller et vous accompagner à chaque étape avec clarté, disponibilité et professionnalisme."
    },
    services: {
      overline: "SERVICES & CONSEILS",
      heading: "Nos prestations de voyage",
      subheading: "Vos réservations, votre itinéraire et votre sérénité : un accompagnement pensé pour vous.",
      viewDetails: "Découvrir ce service",
      items: [
        {
          id: "schengen",
          number: "01",
          title: "Rendez-vous et démarches Visa Schengen",
          subtitle: "Europe & Espace Schengen",
          description: "Accompagnement rigoureux pour la prise de rendez-vous et le suivi de vos démarches vers les principales destinations européennes.",
          highlights: ["France, Espagne, Italie", "Allemagne, Belgique, Malte", "Prise de rendez-vous officielle"],
          targetSection: "europe"
        },
        {
          id: "canada_orientation",
          number: "02",
          title: "Orientation, Canada et Conseils de Voyage",
          subtitle: "Canada, Amérique du Nord & Conseils personnalisés",
          description: "Conseil sur-mesure pour votre projet de voyage au Canada (tourisme et visites familiales) et orientation personnalisée selon votre profil.",
          highlights: ["Visa touristique & visite Canada", "Conseils adaptés à votre profil", "Orientation claire et sereine"],
          targetSection: "canada"
        },
        {
          id: "billetterie_vols",
          number: "03",
          title: "Réservation de billets d'avion internationaux",
          subtitle: "Air Algérie, Tassili, Transavia, Volotea, Vueling...",
          description: "Recherche et émission rapide de vos billets d'avion nationaux et internationaux aux meilleurs tarifs garantis.",
          highlights: ["Lignes nationales & internationales", "Gestion des bagages et sièges", "Réservation en ligne rapide"],
          targetSection: "contact"
        },
        {
          id: "assurance_voyage",
          number: "04",
          title: "Assurances Voyage en ligne",
          subtitle: "Attestations conformes Schengen & Monde",
          description: "Délivrance immédiate de contrats d'assurance voyage conformes aux exigences consulaires pour vos départs à l'étranger.",
          highlights: ["Couverture médicale & rapatriement", "Attestation immédiate", "Conforme Schengen & Monde"],
          targetSection: "contact"
        }
      ]
    },
    europe: {
      overline: "DESTINATIONS EUROPÉENNES",
      heading: "L'Europe à votre portée.",
      subheading: "Une expertise dédiée pour vous orienter, suivre vos rendez-vous et préparer vos démarches de voyage pour les principales capitales européennes.",
      exploreAction: "En savoir plus",
      typicalTitle: "Démarche type :",
      destinations: [
        {
          id: "fr",
          number: "01",
          name: "France",
          city: "Paris",
          description: "Accompagnement attentif pour la prise de rendez-vous et la vérification des justificatifs de séjour.",
          highlights: ["Tourisme & Affaires", "Visite familiale", "Court séjour Schengen"]
        },
        {
          id: "it",
          number: "02",
          name: "Italie",
          city: "Rome",
          description: "Orientation ciblée pour vos demandes vers l'Italie et le respect des critères consulaires.",
          highlights: ["Séjour touristique", "Invitation & hébergement", "Couverture voyage"]
        },
        {
          id: "es",
          number: "03",
          name: "Espagne",
          city: "Madrid",
          description: "Assistance sur-mesure pour vos créneaux et l'organisation claire des pièces administratives requises.",
          highlights: ["Suivi des créneaux", "Séjours loisirs & professionnels", "Organisation documentaire"]
        },
        {
          id: "de",
          number: "04",
          name: "Allemagne",
          city: "Berlin",
          description: "Accompagnement rigoureux et vérification répondant aux critères des représentations consulaires allemandes.",
          highlights: ["Rigueur documentaire", "Fiches professionnelles", "Plan de voyage"]
        },
        {
          id: "be",
          number: "05",
          name: "Belgique",
          city: "Bruxelles",
          description: "Organisation claire pour vos voyages privés, familiaux ou d'affaires vers le cœur de l'Europe.",
          highlights: ["Voyages privés & pros", "Organisation des pièces", "Assurance certifiée"]
        },
        {
          id: "mt",
          number: "06",
          name: "Malte",
          city: "La Valette",
          description: "Accompagnement personnalisé pour vos projets de séjour sur l'archipel méditerranéen.",
          highlights: ["Séjours linguistiques", "Voyages d'agrément", "Demande vérifiée"]
        }
      ]
    },
    canada: {
      overline: "AMÉRIQUE DU NORD",
      heading: "Un projet de voyage au Canada ?",
      description: "Préparez votre projet touristique ou visite familiale avec un accompagnement attentif et professionnel pour votre démarche de visa.",
      stepsTitle: "Le parcours d'accompagnement :",
      steps: [
        { number: "01", title: "Analyse de votre projet", text: "Étude globale de vos souhaits de voyage, des motifs et du calendrier prévu." },
        { number: "02", title: "Collecte & organisation", text: "Structuration méthodique des justificatifs nécessaires à votre demande." },
        { number: "03", title: "Vérification des documents", text: "Examen attentif de chaque pièce pour assurer clarté et cohérence." },
        { number: "04", title: "Assistance aux formulaires", text: "Accompagnement pour renseigner les formulaires officiels requis." },
        { number: "05", title: "Suivi de la démarche", text: "Suivi attentif de l'évolution de la demande jusqu'à l'issue de la procédure." }
      ],
      cta: "Parler à un conseiller Canada",
      legalNotice: "Visado Service propose des prestations de conseil et d'accompagnement aux démarches de voyage. La décision finale d'octroi d'un visa appartient exclusivement aux autorités consulaires compétentes. Aucun prestataire ne peut garantir l'obtention d'un visa."
    },
    approach: {
      overline: "MÉTHODE & TRANSPARENCE",
      heading: "Une approche simple.\nUn accompagnement humain.",
      subheading: "Chaque demande est unique. Nous privilégions une méthodologie claire et rassurante du premier contact à la finalisation.",
      steps: [
        {
          number: "01",
          title: "ÉCOUTER",
          subtitle: "Comprendre votre projet et votre destination.",
          detail: "Nous prenons le temps d'échanger sur vos dates souhaitées, votre statut et vos objectifs de voyage."
        },
        {
          number: "02",
          title: "ANALYSER",
          subtitle: "Identifier les besoins de votre démarche.",
          detail: "Chaque consulat applique des règles précises. Nous identifions les critères clés propres à votre situation."
        },
        {
          number: "03",
          title: "ORGANISER",
          subtitle: "Vous accompagner dans la vérification et l'organisation des pièces requises.",
          detail: "Organisation ordonnée de vos pièces justificatives afin de présenter une demande claire et complète."
        },
        {
          number: "04",
          title: "SUIVRE",
          subtitle: "Vous accompagner dans les différentes étapes de votre démarche.",
          detail: "Guidage pas à pas pour la transmission des éléments et l'anticipation des étapes administratives."
        },
        {
          number: "05",
          title: "VOUS INFORMER",
          subtitle: "Vous tenir informé des étapes et informations utiles.",
          detail: "Une communication continue et transparente pour que vous restiez serein à tout moment."
        }
      ]
    },
    whyUs: {
      overline: "EXCELLENCE & PROXIMITÉ",
      heading: "Pourquoi Visado Service ?",
      subheading: "L'exigence d'un service de voyage rigoureux alliée à la proximité de nos bureaux au cœur d'Oran.",
      pillars: [
        {
          title: "EXPÉRIENCE",
          description: "Une solide connaissance pratique du domaine du voyage, des démarches consulaires et des réservations."
        },
        {
          title: "PROFESSIONNALISME",
          description: "Une approche sérieuse, transparente et méthodique, loin des promesses exagérées du secteur."
        },
        {
          title: "ACCOMPAGNEMENT",
          description: "Un suivi adapté à votre profil et à votre projet de voyage, avec une écoute attentive."
        },
        {
          title: "PROXIMITÉ",
          description: "Des bureaux accessibles au 14 Rue Capitaine Hadri Mohamed, en plein centre d'Oran."
        },
        {
          title: "DISPONIBILITÉ",
          description: "Une équipe accessible et réactive par téléphone, WhatsApp ou directement à nos bureaux."
        }
      ]
    },
    trust: {
      sectionBadge: "Confiance, Rigueur & Transparence",
      sectionTitle: "Services et accompagnement de voyage à Oran",
      sectionDescription: "Au 14 Rue Capitaine Hadri Mohamed, nous vous recevons en personne pour vous orienter, vous assister dans vos démarches et vous accompagner dans vos réservations en toute sérénité.",
      officeBadge: "Adresse officielle",
      officeTitle: "Nos bureaux à Oran",
      officeDescription: "Bureaux d'accueil et de consultation au centre-ville d'Oran pour examiner vos pièces et échanger en toute confidentialité.",
      officeHours: "Samedi - Jeudi : 09h00 - 17h00",
      officeCta: "Itinéraire Google Maps",
      reviewsRatingSuffix: "sur Google Maps",
      reviewsTitle: "Avis Clients Vérifiés",
      reviewsDescription: "Retours d'expérience de voyageurs accompagnés pour leurs démarches de visa Schengen, Canada et réservations.",
      reviewsDescriptionWithCount: "retours d'expérience de voyageurs accompagnés pour leurs démarches de visa Schengen, Canada et réservations.",
      reviewsHighlight1: "Retours d'expérience réels",
      reviewsHighlight2: "Vérification minutieuse",
      reviewsCta: "Consulter les avis Google",
      directBadge: "Ligne Directe",
      directTitle: "Téléphone & WhatsApp Directs",
      directDescription: "Pas de standard automatisé ni d'attente inutile : vous dialoguez en direct avec nos conseillers basés à Oran.",
      directWhatsappLabel: "WhatsApp",
      directCta: "Écrire sur WhatsApp",
      accompanimentBadge: "Sur-mesure",
      accompanimentTitle: "Accompagnement Rigoureux",
      accompanimentDescription: "Conseils personnalisés selon votre destination, suivi de vos créneaux et assistance aux réservations officielles.",
      accompanimentHighlight1: "Conseils et orientation sur-mesure",
      accompanimentHighlight2: "Assistance aux réservations de voyage",
      accompanimentHighlight3: "Transparence totale sans fausses promesses",
      accompanimentCta: "Parler à un conseiller"
    },
    testimonials: {
      overline: "AVIS VÉRIFIÉS GOOGLE MAPS",
      heading: "Transparence & Confiance : nos avis réels sur Google Maps",
      subheading: "Parce que votre projet de voyage mérite une confiance absolue, Visado Service ne publie aucun faux avis. Tous les retours d'expérience et notes sont certifiés et consultables en direct sur notre fiche Google Maps officielle.",
      badgeVerified: "Fiche d'établissement vérifiée",
      viewOnMaps: "Voir tous les avis",
      leaveReview: "Déposer un avis sur Google",
      transparencyNotice: "Transparence garantie : nous ne publions aucun avis fictif. Tous les témoignages de nos clients sont déposés publiquement par de vrais demandeurs sur Google.",
      reviewCountSuffix: "avis",
      excerptsTitle: "Extraits d'avis publiés sur Google Maps",
      lastUpdatedPrefix: "Mis à jour en",
      loadMoreReviews: "Afficher plus d'avis"
    },
    faq: {
      overline: "QUESTIONS FRÉQUENTES",
      heading: "Tout ce que vous devez savoir.",
      subheading: "Des réponses transparentes et précises sur nos prestations et nos services de voyage.",
      items: [
        {
          id: "faq-1",
          question: "Quels pays européens accompagnez-vous ?",
          answer: "Nous accompagnons nos clients pour les principales destinations de l'espace Schengen : France, Italie, Espagne, Allemagne, Belgique, Malte, ainsi que pour d'autres pays européens selon vos projets de voyage."
        },
        {
          id: "faq-2",
          question: "Quels documents dois-je fournir ?",
          answer: "La liste dépend de votre destination et de votre statut. Lors de notre échange à nos bureaux ou à distance, nous vous remettons une orientation claire et personnalisée sur les éléments à réunir."
        },
        {
          id: "faq-3",
          question: "Proposez-vous un accompagnement pour le Canada ?",
          answer: "Oui. Nous vous accompagnons dans les démarches de votre demande de visa touristique ou visite familiale pour le Canada : orientation sur les pièces, assistance aux formulaires et suivi des étapes."
        },
        {
          id: "faq-4",
          question: "Comment contacter ou rencontrer l'équipe de Visado Service ?",
          answer: "Vous pouvez nous appeler directement au +213 557 42 67 84 ou au +213 555 77 84 60, nous écrire sur WhatsApp au +213 557 42 67 84, ou venir directement à nos bureaux situés au 14 Rue Capitaine Hadri Mohamed à Oran."
        },
        {
          id: "faq-5",
          question: "Où se trouvent vos bureaux à Oran ?",
          answer: "Nos bureaux ont pignon sur rue en plein centre d'Oran, au 14 Rue Capitaine Hadri Mohamed (31000). Notre équipe vous accueille du samedi au jeudi de 09h00 à 17h00."
        },
        {
          id: "faq-6",
          question: "Visado Service garantit-il l'obtention du visa ou un rendez-vous consulaire ?",
          answer: "Non, en toute transparence. Les rendez-vous dépendent de leur disponibilité sur les plateformes officielles et ne peuvent être garantis. En cas d'indisponibilité, nous vous orientons vers le dépôt d'une demande écrite auprès de l'organisme concerné. Quant à la décision d'octroi du visa, elle relève exclusivement des autorités consulaires."
        }
      ]
    },
    contact: {
      overline: "PRENONS CONTACT",
      heading: "Parlons de votre prochain voyage.",
      subtitle: "Une question sur une destination, une réservation de vol ou une démarche ? Notre équipe à Oran est à votre écoute.",
      formTitle: "Demande d'accompagnement & contact",
      formSubtitle: "Remplissez ce formulaire et notre conseiller vous recontactera rapidement.",
      fullName: "Nom complet",
      fullNamePlaceholder: "Ex. Mohamed Benali",
      phone: "Téléphone",
      phonePlaceholder: "Ex. 0555 00 00 00",
      email: "Email",
      emailPlaceholder: "Ex. contact@exemple.com",
      destination: "Destination souhaitée",
      destinationPlaceholder: "Choisissez une destination",
      visaType: "Type de démarche ou voyage",
      visaTypePlaceholder: "Ex. Tourisme, Billetterie vol, Famille...",
      message: "Message ou précision",
      messagePlaceholder: "Décrivez brièvement votre projet ou vos dates souhaitées...",
      submitButton: "Envoyer ma demande",
      continueWhatsApp: "Continuer sur WhatsApp",
      directContact: "Nos coordonnées",
      phoneLabel: "Téléphone direct",
      whatsappLabel: "WhatsApp officiel",
      emailLabel: "Courriel électronique",
      addressLabel: "Adresse de nos bureaux",
      hoursLabel: "Heures d'ouverture",
      hoursValue: "Samedi – Jeudi : 09h00 – 17h00",
      serviceZoneLabel: "Zone de service",
      serviceZoneValue: "Oran & toute l'Algérie",
      socialLabel: "Nos réseaux officiels",
      openInMaps: "Ouvrir dans Google Maps",
      formSuccessMessage: "Merci pour votre message. Notre équipe va étudier votre demande et vous recontacter dans les plus brefs délais."
    },
    footer: {
      tagline: "Services liés au voyage, réservations de vols et accompagnement personnalisé à Oran.",
      quickLinks: "Navigation",
      contactTitle: "Nous contacter",
      legalNotice: "Visado Service propose des prestations de services liés au voyage et d'assistance aux démarches. L'octroi d'un visa relève exclusivement de la compétence souveraine des autorités consulaires compétentes. Aucun prestataire ne peut garantir l'obtention d'un visa.",
      copyright: "© 2026 Visado Service. Tous droits réservés."
    },
    whatsapp: {
      floatingLabel: "Discuter avec nous",
      badge: "En ligne"
    },
    announcement: {
      text: "🎄 Préparez vos vacances de fin d'année avec Visado Service ! ✈️ Promotions sur une sélection de réservations d'hôtels toutes destinations • Billets d'avion • Traversées maritimes • Assurance voyage • Conseils et consulting voyage • Accompagnement personnalisé.",
      ariaLabel: "Offres et prestations vacances de fin d'année — Accéder à nos prestations"
    },
    formValidation: {
      nameRequired: "Veuillez saisir votre nom et prénom.",
      nameLength: "Le nom doit contenir entre 2 et 80 caractères.",
      phoneRequired: "Veuillez saisir votre numéro de téléphone.",
      phoneInvalid: "Numéro invalide (ex. 0550 12 34 56, +213 550... ou +format international).",
      emailInvalid: "Veuillez saisir une adresse e-mail valide.",
      messageTooLong: "Le message ne doit pas dépasser 1000 caractères.",
      tooFast: "Veuillez patienter quelques secondes avant d'envoyer le formulaire.",
      rateLimited: "Une demande vient d'être envoyée. Merci de patienter 30 secondes avant un nouvel envoi.",
      networkError: "Impossible de joindre le serveur (connexion ou délai dépassé). Utilisez WhatsApp ou le téléphone ci-dessous :",
      serverError: "L'envoi automatique par e-mail a échoué. Utilisez WhatsApp ou le téléphone ci-dessous :"
    }
  },

  ar: {
    meta: {
      title: "Visado Service وهران | خدمات السفر، الاستشارات وحجوزات الطيران",
      description: "خدمات Visado Service بوهران (14 نهج حادري محمد) : خدمات ومرافقة السفر، استشارات وإرشادات للمسافرين، مساعدة في المواعيد الرسمية وحجوزات الطيران الدولية."
    },
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      europe: "أوروبا",
      canada: "كندا",
      approach: "نهجنا",
      whyUs: "لماذا نحن",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      speakToAdvisor: "تحدث مع مستشار",
      menu: "القائمة",
      close: "إغلاق"
    },
    hero: {
      smallLabel: "VISADO SERVICE — وهران",
      title: "خبرة واحترافية لمرافقتكم في عالم السفر",
      subtitle: "نضع خبرتنا في خدمتكم لمرافقتكم وتوجيهكم في مختلف خدمات وإجراءات السفر، من حجز التذاكر والاستشارات إلى المتابعة الدقيقة لرحلتكم بكل شفافية واحترافية.",
      ctaPrimary: "تحدث مع مستشار",
      ctaSecondary: "اكتشف خدماتنا",
      scrollPrompt: "اكتشف خدماتنا ومكاتبنا"
    },
    intro: {
      overline: "وكالتكم للاستشارة والمرافقة في السفر",
      heading: "أكثر من مجرد إجراء.\nمشروع سفر وطموح حقيقي.",
      paragraph1: "مع Visado Service ندرك تماماً أن السفر يمثل أكثر بكثير من مجرد معاملات ورقية. إنه انطلاق لمشروع، اكتشاف لآفاق جديدة أو خطوة مهمة في حياتكم.",
      paragraph2: "دورنا يتمثل في مرافقتكم بمنهجية واضحة، إصغاء شخصي واحترافية عالية في كل مرحلة من مراحل رحلتكم."
    },
    services: {
      overline: "خدمات واستشارات",
      heading: "خدمات سفر مصممة لتسهيل رحلتكم",
      subheading: "حجوزاتكم، رحلتكم، وجهتكم وراحتكم : مرافقة شخصية مدروسة لأجلكم.",
      viewDetails: "تفاصيل الخدمة",
      items: [
        {
          id: "schengen",
          number: "01",
          title: "مواعيد وإجراءات تأشيرة شنغن",
          subtitle: "أوروبا ومنطقة شنغن",
          description: "مرافقة دقيقة لحجز المواعيد ومتابعة إجراءات السفر لمختلف الوجهات الأوروبية وفق المعايير الرسمية.",
          highlights: ["فرنسا، إسبانيا وإيطاليا", "ألمانيا، بلجيكا ومالطا", "متابعة المواعيد الرسمية"],
          targetSection: "europe"
        },
        {
          id: "canada_orientation",
          number: "02",
          title: "توجيه، تأشيرة كندا واستشارات السفر",
          subtitle: "كندا، أمريكا الشمالية واستشارات مخصصة",
          description: "إرشادات وتوجيه مخصص لرحلاتكم نحو كندا (سياحة وزيارات عائلية) مع مرافقة استشارية دقيقة بحسب وضعية كل مسافر.",
          highlights: ["تأشيرة السياحة والزيارة لكندا", "استشارات مخصصة لرحلتكم", "توجيه واضح ومرافقة مطمئنة"],
          targetSection: "canada"
        },
        {
          id: "billetterie_vols",
          number: "03",
          title: "حجز تذاكر الطيران لجميع الشركات الدولية",
          subtitle: "الجزائرية، طاسيلي، ترانسافيا، فولوتيا، فيولينغ...",
          description: "حجز فوري لتذاكر الطيران الداخلية والدولية عبر كافة الخطوط العالمية بأفضل الأسعار وأنسب المسارات.",
          highlights: ["رحلات دولية وداخلية منتظمة", "إدارة الأمتعة والمقاعد", "حجز فوري وتأكيد سريع"],
          targetSection: "contact"
        },
        {
          id: "assurance_voyage",
          number: "04",
          title: "تأمين السفر الدولي عبر الإنترنت",
          subtitle: "شهادات تأمين سفر معتمدة قنصلياً",
          description: "إصدار فوري لشهادات تأمين السفر المعتمدة والمطابقة لكافة الشروط القنصلية للتغطية الطبية والطوارئ.",
          highlights: ["تغطية طبية وطوارئ شاملة", "إصدار فوري لشهادة التأمين", "مطابق لشروط شنغن ودول العالم"],
          targetSection: "contact"
        }
      ]
    },
    europe: {
      overline: "الوجهات الأوروبية",
      heading: "أوروبا بين يديكم.",
      subheading: "مرافقة دقيقة لتتبع المواعيد وإرشادات السفر نحو أهم العواصم والبلدان الأوروبية.",
      exploreAction: "المزيد من التفاصيل",
      typicalTitle: "مسار المعاملة :",
      destinations: [
        {
          id: "fr",
          number: "01",
          name: "فرنسا",
          city: "باريس",
          description: "مرافقة دقيقة لمواعيد التأشيرة وترتيب إثباتات الإقامة والشروط المطلوبة.",
          highlights: ["سياحة وأعمال", "زيارات عائلية", "إقامة قصيرة شنغن"]
        },
        {
          id: "it",
          number: "02",
          name: "إيطاليا",
          city: "روما",
          description: "توجيه منظم لطلبات السفر نحو إيطاليا مع احترام كافة المتطلبات القنصلية الرسمية.",
          highlights: ["إقامة سياحية", "دعوات واستضافة", "تأمين سفر معتمد"]
        },
        {
          id: "es",
          number: "03",
          name: "إسبانيا",
          city: "مدريد",
          description: "مساعدة مخصصة لتتبع المواعيد والترتيب الواضح للمستندات المطلوبة.",
          highlights: ["متابعة المواعيد", "رحلات ترفيهية ومهنية", "تناسق المستندات"]
        },
        {
          id: "de",
          number: "04",
          name: "ألمانيا",
          city: "برلين",
          description: "تحضير صارم يتوافق مع المعايير والشروط الصادرة عن الممثليات القنصلية الألمانية.",
          highlights: ["دقة في التنظيم", "إثباتات مهنية", "برنامج سفر واضح"]
        },
        {
          id: "be",
          number: "05",
          name: "بلجيكا",
          city: "بروكسل",
          description: "تنظيم شامل للرحلات الخاصة أو العائلية أو المهنية إلى قلب أوروبا.",
          highlights: ["رحلات خاصة ومهنية", "ترتيب المستندات", "تأمين معتمد"]
        },
        {
          id: "mt",
          number: "06",
          name: "مالطا",
          city: "فاليتا",
          description: "مرافقة مخصصة لرحلات الاستجمام أو الدراسة في الأرخبيل المتوسطي.",
          highlights: ["دراسة لغات", "رحلات سياحية", "وثائق مرتبة بعناية"]
        }
      ]
    },
    canada: {
      overline: "أمريكا الشمالية",
      heading: "هل تخططون لرحلة إلى كندا ؟",
      description: "نرافقكم في تحضير وتتبع طلب التأشيرة السياحية أو الزيارة العائلية بمستوى مهني عالٍ.",
      stepsTitle: "مسار المرافقة الشامل :",
      steps: [
        { number: "01", title: "تحليل مشروعكم", text: "دراسة شاملة لأهداف رحلتكم وتواريخ السفر المرغوبة." },
        { number: "02", title: "ترتيب المستندات المطلوبة", text: "تنظيم المستندات الداعمة لطلبكم وفق معايير واضحة." },
        { number: "03", title: "مراجعة المعطيات وتدقيقها", text: "فحص دقيق للتأكد من وضوح كافة البيانات وتناسقها." },
        { number: "04", title: "المساعدة في الاستمارات", text: "مساعدتكم في تعبئة الاستمارات الرسمية بالمعلومات الصحيحة." },
        { number: "05", title: "متابعة المراحل الإدارية", text: "مواكبة خطوات المعاملة حتى استكمال كافة الإجراءات الإدارية." }
      ],
      cta: "تحدث مع مستشار تأشيرة كندا",
      legalNotice: "تقدم Visado Service خدمات المساعدة والمرافقة في إجراءات السفر. القرار النهائي بمنح أو رفض التأشيرة يعود حصراً وسيادياً للسلطات القنصلية المختصة. لا يمكن لأي جهة ضمان الحصول على التأشيرة."
    },
    approach: {
      overline: "المنهجية والشفافية",
      heading: "نهج بسيط.\nمرافقة إنسانية واضحة.",
      subheading: "كل رحلة تحظى باهتمام خاص. نعتمد منهجية واضحة ومريحة تبدأ من أول اتصال وحتى نهاية الإجراءات.",
      steps: [
        {
          number: "01",
          title: "الإصغاء",
          subtitle: "فهم مشروعكم والوجهة المستهدفة.",
          detail: "نخصص الوقت الكافي للاستماع لأهداف رحلتكم وتواريخ سفركم المفضلة."
        },
        {
          number: "02",
          title: "التحليل",
          subtitle: "تحديد الاحتياجات الدقيقة للطلب.",
          detail: "كل وجهة تضع شروطاً معينة؛ نحدد المتطلبات الملائمة لرحلتكم بدقة."
        },
        {
          number: "03",
          title: "الترتيب والمراجعة",
          subtitle: "مرافقتكم في تنظيم وتدقيق المعطيات.",
          detail: "تنظيم منهجي وتدقيق لكافة الأوراق لتقديم طلب واضح ومستوفٍ للشروط."
        },
        {
          number: "04",
          title: "المتابعة",
          subtitle: "مرافقتكم في مختلف خطوات الرحلة.",
          detail: "توجيه مستمر ومتابعة للمواعيد والإجراءات حتى استكمال المعاملة."
        },
        {
          number: "05",
          title: "إبقاؤكم على اطلاع",
          subtitle: "إعلامكم بالمستجدات والمعلومات المفيدة.",
          detail: "تواصل دائم وشفاف يمنحكم الطمأنينة والوضوح طوال فترة المعاملة."
        }
      ]
    },
    whyUs: {
      overline: "التميز والقرب",
      heading: "لماذا Visado Service ؟",
      subheading: "خدمة سفر راقية وموثوقة ممزوجة بقرب وتواجد مكاتبنا في قلب وهران.",
      pillars: [
        {
          title: "خبرة في مجال السفر",
          description: "معرفة عملية دقيقة بإجراءات السفر، تتبع المواعيد وحجوزات الطيران."
        },
        {
          title: "احترافية وشفافية",
          description: "تعامل صادق وشفاف دون وعود مبالغ فيها أو إيهام بما لا نملكه."
        },
        {
          title: "مرافقة شخصية",
          description: "متابعة تراعي خصوصية كل مسافر واحتياجات رحلته بعيداً عن القوالب الجاهزة."
        },
        {
          title: "قرب ومقر رسمي",
          description: "مكاتب رسمية في وهران بشارع حضري محمد، ترحب بكم دائماً للاستشارة والاستقبال."
        },
        {
          title: "سهولة التواصل",
          description: "فريق متعاون ومتاح للإجابة عن استفساراتكم عبر الهاتف أو الواتساب أو في مكاتبنا."
        }
      ]
    },
    trust: {
      sectionBadge: "ثقة وشفافية • وهران",
      sectionTitle: "خدمات سفر ومرافقة متكاملة في قلب وهران",
      sectionDescription: "نستقبلكم في مكاتبنا بشارع حضري محمد لمرافقتكم وتوجيهكم في كافة إجراءات وحجوزات سفركم بكل شفافية واحترافية.",
      officeBadge: "مقر رسمي",
      officeTitle: "مكاتبنا المفتوحة بوهران",
      officeDescription: "فضاء استقبال ومكاتب استشارة مكيفة ومهيأة لاستقبالكم مباشرة لمراجعة الوثائق والتوجيه في الإجراءات.",
      officeHours: "السبت - الخميس: 09:00 إلى 17:00",
      officeCta: "موقعنا على الخريطة",
      reviewsRatingSuffix: "على Google Maps",
      reviewsTitle: "تقييمات موثقة من زبائن حقيقيين",
      reviewsDescription: "تقييمات حقيقية لمسافرين رافقناهم في إجراءات تأشيرة إسبانيا، فرنسا، كندا وحجوزات السفر.",
      reviewsDescriptionWithCount: "تقييماً حقيقياً لمسافرين رافقناهم في إجراءات تأشيرة إسبانيا، فرنسا، كندا وحجوزات السفر.",
      reviewsHighlight1: "شهادات زبائن موثوقة",
      reviewsHighlight2: "تدقيق دقيق قبل الإيداع",
      reviewsCta: "قراءة التقييمات على Google",
      directBadge: "خط مباشر",
      directTitle: "تواصل فوري دون وسطاء",
      directDescription: "تواصل مباشر مع مستشارينا عبر الهاتف أو تطبيق واتساب للحصول على استفسارات سريعة وتحديد موعد الاستقبال.",
      directWhatsappLabel: "واتساب",
      directCta: "مراسلة عبر واتساب",
      accompanimentBadge: "دراسة دقيقة",
      accompanimentTitle: "مرافقة شاملة لرحلتكم",
      accompanimentDescription: "استشارات شخصية، متابعة المواعيد المتاحة، ومساعدة في حجوزات السفر عبر المنصات المعتمدة.",
      accompanimentHighlight1: "استشارات وإرشادات مخصصة",
      accompanimentHighlight2: "مساعدة في حجوزات الطيران والإقامة",
      accompanimentHighlight3: "شفافية كاملة دون وعود وهمية",
      accompanimentCta: "تحدث مع مستشار"
    },
    testimonials: {
      overline: "تقييمات معتمدة على خرائط GOOGLE",
      heading: "الشفافية الكاملة : تجارب وآراء عملائنا الحقيقية",
      subheading: "لأن مشروع سفركم يستحق الثقة والوضوح التام، لا تنشر Visado Service أي تقييم وهمي أو غير حقيقي. جميع تقييمات وتجارب المسافرين موثقة ومتاحة مباشرة عبر صفحتنا الرسمية على خرائط Google.",
      badgeVerified: "نشاط رسمي موثق",
      viewOnMaps: "عرض كل التقييمات",
      leaveReview: "إضافة تقييمكم على Google",
      transparencyNotice: "شفافية ومصداقية تامة : لا نضع أي تقييم وهمي. تجدون تجارب العملاء منشورة علناً وبكل مصداقية عبر صفحتنا على Google Maps.",
      reviewCountSuffix: "تقييم",
      excerptsTitle: "مقتطفات من تقييمات منشورة على خرائط Google",
      lastUpdatedPrefix: "آخر تحديث في",
      loadMoreReviews: "عرض المزيد من التقييمات"
    },
    faq: {
      overline: "الأسئلة الشائعة",
      heading: "كل ما تودون معرفته.",
      subheading: "إجابات واضحة ودقيقة حول خدماتنا وإجراءات السفر.",
      items: [
        {
          id: "faq-1",
          question: "ما هي الوجهات التي تقدمون مرافقة بشأنها ؟",
          answer: "نرافق عملاءنا في أهم وجهات منطقة شنغن (فرنسا، إسبانيا، إيطاليا، ألمانيا، بلجيكا، مالطا...)، كندا، بالإضافة إلى حجوزات الطيران نحو كافة دول العالم."
        },
        {
          id: "faq-2",
          question: "ما هي المستندات التي ينبغي عليّ تقديمها ؟",
          answer: "تختلف القائمة حسب الوجهة ونوع الرحلة. في أول اتصال أو زيارة لمكاتبنا، نقدم لكم توجيهاً دقيقاً ومخصصاً بحسب وضعكم."
        },
        {
          id: "faq-3",
          question: "هل تقدمون مرافقة خاصة بتأشيرة كندا ؟",
          answer: "نعم. نقدم مرافقة متكاملة لطلبات التأشيرة السياحية والزيارة العائلية إلى كندا : دراسة الطلب، التحقق من الوثائق، المساعدة في ملء الاستمارات الرسمية ومواكبة كافة المراحل."
        },
        {
          id: "faq-4",
          question: "كيف يمكنني التواصل مع مستشاري Visado Service ؟",
          answer: "يمكنكم الاتصال بنا مباشرة على الرقم +213 557 42 67 84 أو +213 555 77 84 60، أو عبر الواتساب على +213 557 42 67 84، أو زيارة مقرنا الكائن بـ 14، شارع حضري محمد بوهران."
        },
        {
          id: "faq-5",
          question: "أين تقع مكاتبكم في وهران ؟",
          answer: "تقع مكاتبنا في موقع مركزي بوسط مدينة وهران: 14، شارع حضري محمد، وهران، الجزائر، الرمز البريدي 31000. نستقبلكم بكل ترحيب من السبت إلى الخميس (09:00 - 17:00)."
        },
        {
          id: "faq-6",
          question: "هل تضمن Visado Service الحصول على التأشيرة أو موعد قنصلي؟",
          answer: "لا، بكل شفافية. المواعيد مرتبطة بتوفرها على المنصات الرسمية ولا يمكن ضمانها. في حال عدم توفرها، نوجّهكم إلى تقديم طلب خطي لدى الجهة المعنية. أما قرار منح التأشيرة، فيعود حصريًا للسلطات القنصلية."
        }
      ]
    },
    contact: {
      overline: "تواصل معنا",
      heading: "لنتحدث حول رحلتكم القادمة.",
      subtitle: "هل لديكم استفسار بخصوص وجهتكم أو حجز رحلتكم؟ فريقنا في وهران رهن إشارتكم.",
      formTitle: "طلب استشارة وتوجيه",
      formSubtitle: "املأ هذا النموذج وسيتواصل معكم أحد مستشارينا في أقرب وقت.",
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "مثال: محمد بن علي",
      phone: "رقم الهاتف",
      phonePlaceholder: "مثال: 0555 00 00 00",
      email: "البريد الإلكتروني",
      emailPlaceholder: "مثال: contact@example.com",
      destination: "الوجهة المطلوبة",
      destinationPlaceholder: "اختر الوجهة",
      visaType: "نوع الرحلة أو الخدمة",
      visaTypePlaceholder: "مثال: سياحة، حجز طيران، عائلية...",
      message: "تفاصيل أو استفسار",
      messagePlaceholder: "صف باختصار مشروع سفركم أو المواعيد المرغوبة...",
      submitButton: "إرسال طلبي",
      continueWhatsApp: "المتابعة عبر الواتساب",
      directContact: "بيانات الاتصال المباشرة",
      phoneLabel: "الهاتف المباشر",
      whatsappLabel: "الواتساب الرسمي",
      emailLabel: "البريد الإلكتروني",
      addressLabel: "العنوان ومقر الاستقبال",
      hoursLabel: "أوقات العمل",
      hoursValue: "السبت – الخميس : 09:00 – 17:00",
      serviceZoneLabel: "منطقة الخدمة",
      serviceZoneValue: "وهران وكافة أنحاء الجزائر",
      socialLabel: "حساباتنا الرسمية",
      openInMaps: "فتح في خرائط Google",
      formSuccessMessage: "شكراً لرسالتكم. سيقوم فريقنا بدراسة طلبكم والتواصل معكم في أقرب وقت ممكن."
    },
    footer: {
      tagline: "خدمات السفر، الاستشارات، مساعدة المواعيد وحجوزات الطيران الدولية بوهران.",
      quickLinks: "تصفح الموقع",
      contactTitle: "الاتصال بنا",
      legalNotice: "تقدم Visado Service خدمات المرافقة والمساعدة في إجراءات السفر. القرارات المتعلقة بطلبات التأشيرة تصدر حصرياً وسيادياً عن السلطات القنصلية المختصة. لا تضمن أي جهة قبول أي تأشيرة.",
      copyright: "© 2026 Visado Service. جميع الحقوق محفوظة."
    },
    whatsapp: {
      floatingLabel: "تواصل معنا مباشرة",
      badge: "متصل الآن"
    },
    announcement: {
      text: "🎄 حضّروا عطلة نهاية السنة مع Visado Service ! ✈️ عروض ترويجية على مجموعة مختارة من حجوزات الفنادق لجميع الوجهات • تذاكر الطيران • الرحلات البحرية • تأمين السفر • استشارات وتوجيه السفر • مرافقة مخصصة.",
      ariaLabel: "عروض وخدمات عطلة نهاية السنة — الانتقال إلى قسم الخدمات"
    },
    formValidation: {
      nameRequired: "يرجى إدخال الاسم الكامل.",
      nameLength: "يجب أن يحتوي الاسم على ما بين 2 و80 حرفاً.",
      phoneRequired: "يرجى إدخال رقم الهاتف.",
      phoneInvalid: "رقم الهاتف غير صالح (مثال: 0550 12 34 56 أو +213 550... أو صيغة دولية +).",
      emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
      messageTooLong: "يجب ألا يتجاوز نص الرسالة 1000 حرف.",
      tooFast: "يرجى الانتظار بضع ثوانٍ قبل إرسال الطلب.",
      rateLimited: "تم إرسال طلب للتو. يرجى الانتظار 30 ثانية قبل إرسال طلب جديد.",
      networkError: "تعذر الاتصال بالخادم أو انتهت مهلة الطلب. يمكنكم التواصل مباشرة عبر واتساب أو الهاتف :",
      serverError: "تعذر إرسال الطلب تلقائياً عبر الخادم. يمكنكم التواصل مباشرة عبر واتساب أو الهاتف :"
    }
  },

  en: {
    meta: {
      title: "Visado Service | Travel Services, Advisory & Flight Bookings in Oran",
      description: "Visado Service in Oran (14 Rue Hadri Mohamed): Flight bookings, Schengen & Canada appointment guidance, and personalized travel consultation."
    },
    nav: {
      home: "Home",
      services: "Services",
      europe: "Europe",
      canada: "Canada",
      approach: "Our Approach",
      whyUs: "Why Us",
      faq: "FAQ",
      contact: "Contact",
      speakToAdvisor: "Speak to an Advisor",
      menu: "Menu",
      close: "Close"
    },
    hero: {
      smallLabel: "VISADO SERVICE — ORAN",
      title: "Expertise and dedication to accompany your travels.",
      subtitle: "Located in Oran to provide flight booking assistance, appointment procedures, personalized advisory, and journey guidance with complete transparency.",
      ctaPrimary: "Speak to an Advisor",
      ctaSecondary: "Discover Our Services",
      scrollPrompt: "EXPLORE OUR SERVICES"
    },
    intro: {
      overline: "YOUR TRAVEL PARTNER",
      heading: "More than a procedure.\nA true journey endeavor.",
      paragraph1: "At Visado Service, we believe that traveling represents far more than administrative paperwork. It marks the inception of a project, a discovery, or meaningful family reunions.",
      paragraph2: "Our team welcomes you at our offices in central Oran to listen, advise, and accompany every step of your journey with clarity and dedication."
    },
    services: {
      overline: "SERVICES & GUIDANCE",
      heading: "Travel services designed for your peace of mind",
      subheading: "Your bookings, your itinerary, and your destination: a personalized accompaniment tailored to you.",
      viewDetails: "Explore service",
      items: [
        {
          id: "schengen",
          number: "01",
          title: "Schengen Visa Appointments & Procedures",
          subtitle: "Europe & Schengen Area",
          description: "Dedicated guidance for official appointment bookings and procedure follow-up across premier European destinations.",
          highlights: ["France, Spain, Italy", "Germany, Belgium, Malta", "Official appointment tracking"],
          targetSection: "europe"
        },
        {
          id: "canada_orientation",
          number: "02",
          title: "Travel Guidance, Canada & Advisory",
          subtitle: "Canada, North America & Tailored Guidance",
          description: "Tailored consultation for Canadian visitor visas and strategic travel advisory aligned with your specific journey.",
          highlights: ["Canada visitor & family visa", "Custom travel consultation", "Clear and reliable guidance"],
          targetSection: "canada"
        },
        {
          id: "billetterie_vols",
          number: "03",
          title: "International Flight Ticket Bookings",
          subtitle: "Air Algérie, Tassili, Transavia, Volotea, Vueling...",
          description: "Fast search and booking of domestic and international flights at optimal rates across all major airlines.",
          highlights: ["Domestic & international routes", "Baggage and seating options", "Instant online booking confirmation"],
          targetSection: "contact"
        },
        {
          id: "assurance_voyage",
          number: "04",
          title: "Online Travel Insurance",
          subtitle: "Consular-Compliant Travel Certificates",
          description: "Immediate issuance of travel insurance certificates compliant with consular standards for worldwide travel.",
          highlights: ["Medical & emergency coverage", "Instant certificate issuance", "Compliant Schengen & worldwide"],
          targetSection: "contact"
        }
      ]
    },
    europe: {
      overline: "EUROPEAN DESTINATIONS",
      heading: "Europe awaits.",
      subheading: "Dedicated guidance for appointments, travel documentation, and verified bookings across premier European destinations.",
      exploreAction: "Learn more",
      typicalTitle: "Procedure highlights:",
      destinations: [
        {
          id: "fr",
          number: "01",
          name: "France",
          city: "Paris",
          description: "Precise support for appointment scheduling and rigorous verification of stay documentation.",
          highlights: ["Tourism & Business", "Family visits", "Short-stay Schengen"]
        },
        {
          id: "it",
          number: "02",
          name: "Italy",
          city: "Rome",
          description: "Targeted orientation for Italian visa submissions upholding official consular criteria.",
          highlights: ["Tourist stays", "Invitations & lodging", "Certified travel insurance"]
        },
        {
          id: "es",
          number: "03",
          name: "Spain",
          city: "Madrid",
          description: "Custom assistance for appointment monitoring and clear organization of submitted records.",
          highlights: ["Slot tracking", "Leisure & corporate files", "Proof consistency"]
        },
        {
          id: "de",
          number: "04",
          name: "Germany",
          city: "Berlin",
          description: "Rigorous verification and guidance satisfying the standards of German consular authorities.",
          highlights: ["Document precision", "Professional records", "Structured travel plan"]
        },
        {
          id: "be",
          number: "05",
          name: "Belgium",
          city: "Brussels",
          description: "Clear organization for private, family, or business travel into the heart of Europe.",
          highlights: ["Private & business trips", "Organized records", "Certified insurance"]
        },
        {
          id: "mt",
          number: "06",
          name: "Malta",
          city: "Valletta",
          description: "Personalized guidance for travel, language studies, or leisure across the Mediterranean archipelago.",
          highlights: ["Language programs", "Leisure travel", "Verified application"]
        }
      ]
    },
    canada: {
      overline: "NORTH AMERICA",
      heading: "Planning a journey to Canada?",
      description: "Prepare your tourist or family visit ambition with elevated accompaniment and attentive advice.",
      stepsTitle: "Our accompaniment pathway:",
      steps: [
        { number: "01", title: "Project analysis", text: "Thorough appraisal of your travel intentions and target departure dates." },
        { number: "02", title: "Document structuring", text: "Methodical gathering and organized compilation of needed proofs." },
        { number: "03", title: "Information verification", text: "Careful review of every element to guarantee clarity and alignment." },
        { number: "04", title: "Portal form assistance", text: "Methodical support filling out official portal declarations." },
        { number: "05", title: "Procedure tracking", text: "Attentive follow-through across each administrative milestone." }
      ],
      cta: "Speak to a Canada Advisor",
      legalNotice: "Visado Service provides travel services and administrative accompaniment. Final decisions on visa applications are rendered solely and sovereignly by competent consular authorities. No entity can guarantee visa issuance."
    },
    approach: {
      overline: "METHODOLOGY & TRANSPARENCY",
      heading: "A clear methodology.\nA human-centric accompaniment.",
      subheading: "Every applicant brings a distinct journey. We uphold an uncomplicated and reassuring approach from initial contact to completion.",
      steps: [
        {
          number: "01",
          title: "LISTEN",
          subtitle: "Understand your ambition and destination.",
          detail: "We dedicate time to review your desired departure timelines, status, and journey aspirations."
        },
        {
          number: "02",
          title: "ANALYZE",
          subtitle: "Identify the exact regulatory requirements.",
          detail: "Consular frameworks differ; we isolate the critical checkpoints relevant to your case."
        },
        {
          number: "03",
          title: "ORGANIZE",
          subtitle: "Assist you in structuring and auditing your application.",
          detail: "Methodical ordering of all supporting items to exhibit a cohesive, impeccably ordered submission."
        },
        {
          number: "04",
          title: "FOLLOW UP",
          subtitle: "Accompany you across every procedure step.",
          detail: "Step-by-step navigation anticipating administrative timelines and formal expectations."
        },
        {
          number: "05",
          title: "KEEP YOU INFORMED",
          subtitle: "Provide timely updates and actionable insights.",
          detail: "Clear and continuous communication ensuring complete peace of mind throughout."
        }
      ]
    },
    whyUs: {
      overline: "EXCELLENCE & PROXIMITY",
      heading: "Why Visado Service?",
      subheading: "The distinction of a dedicated travel service harmonized with established welcoming offices in Oran.",
      pillars: [
        {
          title: "EXPERIENCE",
          description: "Practical and in-depth familiarity with travel logistics, appointment tracking, and reservations."
        },
        {
          title: "PROFESSIONALISM",
          description: "A structured, honest, and transparent approach, far from exaggerated promises."
        },
        {
          title: "ACCOMPANIMENT",
          description: "Guidance curated to your unique journey with attentive, personal listening."
        },
        {
          title: "PROXIMITY",
          description: "A welcoming physical office in central Oran at 14 Rue Capitaine Hadri Mohamed."
        },
        {
          title: "AVAILABILITY",
          description: "An accessible, responsive team ready via direct phone, WhatsApp, or in person at our offices."
        }
      ]
    },
    trust: {
      sectionBadge: "Trust, Rigor & Transparency",
      sectionTitle: "Integrated travel services and guidance in central Oran",
      sectionDescription: "At 14 Rue Capitaine Hadri Mohamed, we welcome you in person to guide you through your travel bookings and application procedures with complete transparency.",
      officeBadge: "Official Address",
      officeTitle: "Our Offices in Oran",
      officeDescription: "Reception and consultation offices in downtown Oran to review your documents and discuss your travel plans in complete confidentiality.",
      officeHours: "Saturday - Thursday: 09:00 - 17:00",
      officeCta: "Google Maps Directions",
      reviewsRatingSuffix: "on Google Maps",
      reviewsTitle: "Verified Client Reviews",
      reviewsDescription: "Authentic reviews from travelers accompanied for their Schengen, Canada visa procedures, and travel bookings.",
      reviewsDescriptionWithCount: "authentic reviews from travelers accompanied for their Schengen, Canada visa procedures, and travel bookings.",
      reviewsHighlight1: "Authentic client feedback",
      reviewsHighlight2: "Careful pre-submission verification",
      reviewsCta: "Read Google Reviews",
      directBadge: "Direct Line",
      directTitle: "Direct Phone & WhatsApp",
      directDescription: "No automated switchboard or unnecessary waiting: you speak directly with our advisors based in Oran.",
      directWhatsappLabel: "WhatsApp",
      directCta: "Message on WhatsApp",
      accompanimentBadge: "Tailored",
      accompanimentTitle: "Rigorous Accompaniment",
      accompanimentDescription: "Personalized advice according to your destination, appointment slot monitoring, and assistance with official bookings.",
      accompanimentHighlight1: "Tailored advice and guidance",
      accompanimentHighlight2: "Travel booking assistance",
      accompanimentHighlight3: "Total transparency with no false promises",
      accompanimentCta: "Speak to an advisor"
    },
    testimonials: {
      overline: "VERIFIED GOOGLE MAPS REVIEWS",
      heading: "Total Transparency: Real Client Reviews on Google Maps",
      subheading: "Because trust cannot be purchased through artificial feedback, Visado Service publishes zero mock reviews. All applicant experiences and ratings are verified and viewable in real time on our official Google Maps listing.",
      badgeVerified: "Verified Business Profile",
      viewOnMaps: "See all reviews",
      leaveReview: "Leave a Google Review",
      transparencyNotice: "Guaranteed authenticity: we do not publish fictional reviews. All client feedback is publicly submitted by verified travelers on our Google profile.",
      reviewCountSuffix: "reviews",
      excerptsTitle: "Excerpts of reviews published on Google Maps",
      lastUpdatedPrefix: "Updated in",
      loadMoreReviews: "Show more reviews"
    },
    faq: {
      overline: "FREQUENT QUESTIONS",
      heading: "Everything you need to know.",
      subheading: "Clear and transparent answers regarding our travel services and procedures.",
      items: [
        {
          id: "faq-1",
          question: "Which destinations do you cover?",
          answer: "We assist travelers across premier Schengen destinations (France, Spain, Italy, Germany, Belgium, Malta...), Canada, and provide worldwide flight ticketing."
        },
        {
          id: "faq-2",
          question: "Which documents should I provide?",
          answer: "Checklists vary by destination and traveler profile. During our in-office consultation or phone assessment, we provide clear, customized guidance on necessary items."
        },
        {
          id: "faq-3",
          question: "Do you offer accompaniment for Canadian visas?",
          answer: "Yes. We assist with Canadian visitor and tourist visa applications: guidance on proofs, official portal form assistance, and milestone follow-through."
        },
        {
          id: "faq-4",
          question: "How can I contact or visit Visado Service?",
          answer: "You can reach us directly by phone at +213 557 42 67 84 or +213 555 77 84 60, via WhatsApp at +213 557 42 67 84, or by visiting our office at 14 Rue Capitaine Hadri Mohamed in Oran."
        },
        {
          id: "faq-5",
          question: "Where are your offices located in Oran?",
          answer: "Our office is centrally located in Oran at 14 Rue Capitaine Hadri Mohamed, Oran, Algeria, 31000. We welcome visitors Saturday through Thursday from 09:00 to 17:00."
        },
        {
          id: "faq-6",
          question: "Does Visado Service guarantee obtaining a visa or a consular appointment?",
          answer: "No, in full transparency. Appointments depend on availability on official platforms and cannot be guaranteed. If unavailable, we guide you to submit a written request to the relevant authority. As for the visa granting decision, it belongs exclusively to consular authorities."
        }
      ]
    },
    contact: {
      overline: "GET IN TOUCH",
      heading: "Let's discuss your next journey.",
      subtitle: "Have questions about a destination, flight booking, or travel procedure? Our team in Oran is ready to assist.",
      formTitle: "Request Guidance & Consultation",
      formSubtitle: "Complete this inquiry form and an advisor will connect with you promptly.",
      fullName: "Full Name",
      fullNamePlaceholder: "E.g. Mohamed Benali",
      phone: "Phone Number",
      phonePlaceholder: "E.g. 0555 00 00 00",
      email: "Email Address",
      emailPlaceholder: "E.g. contact@example.com",
      destination: "Desired Destination",
      destinationPlaceholder: "Select a destination",
      visaType: "Trip Category or Service",
      visaTypePlaceholder: "E.g. Tourist, Flight booking, Family...",
      message: "Message or Inquiries",
      messagePlaceholder: "Briefly outline your travel intent or target dates...",
      submitButton: "Send My Request",
      continueWhatsApp: "Continue on WhatsApp",
      directContact: "Direct Coordinates",
      phoneLabel: "Direct Phone",
      whatsappLabel: "Official WhatsApp",
      emailLabel: "Electronic Mail",
      addressLabel: "Office Address",
      hoursLabel: "Opening Hours",
      hoursValue: "Saturday – Thursday: 09:00 – 17:00",
      serviceZoneLabel: "Service Zone",
      serviceZoneValue: "Oran & throughout Algeria",
      socialLabel: "Official Social Channels",
      openInMaps: "Open in Google Maps",
      formSuccessMessage: "Thank you for reaching out. Our team will review your inquiry and contact you shortly."
    },
    footer: {
      tagline: "Travel services, flight reservations, and dedicated journey accompaniment in Oran.",
      quickLinks: "Navigation",
      contactTitle: "Contact Us",
      legalNotice: "Visado Service is a provider of travel services and administrative accompaniment. Final decisions on visa applications are rendered solely by competent government authorities. No provider can guarantee visa issuance.",
      copyright: "© 2026 Visado Service. All rights reserved."
    },
    whatsapp: {
      floatingLabel: "Chat with an Advisor",
      badge: "Online"
    },
    announcement: {
      text: "🎄 Plan your year-end holidays with Visado Service! ✈️ Promotions on selected hotel bookings across all destinations • Flight tickets • Maritime crossings • Travel insurance • Travel consulting & advisory • Personalized accompaniment.",
      ariaLabel: "Year-end holiday offers and services — Go to our services section"
    },
    formValidation: {
      nameRequired: "Please enter your full name.",
      nameLength: "Name must be between 2 and 80 characters.",
      phoneRequired: "Please enter your phone number.",
      phoneInvalid: "Invalid phone number (e.g. 0550 12 34 56, +213 550..., or international +...).",
      emailInvalid: "Please enter a valid email address.",
      messageTooLong: "Message must not exceed 1000 characters.",
      tooFast: "Please wait a few seconds before submitting the form.",
      rateLimited: "A request was just submitted. Please wait 30 seconds before sending another.",
      networkError: "Unable to reach the server (connection or timeout). Please use WhatsApp or phone below:",
      serverError: "Automatic email submission failed. Please use WhatsApp or phone below:"
    }
  }
};

