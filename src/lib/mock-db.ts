/**
 * In-memory Prisma mock fallback for AI Studio runtime when DATABASE_URL is not configured.
 * Mirrors the schema and demo seed data from prisma/seed.ts so the storefront and admin work out of the box.
 */
import { randomBytes, scryptSync, createHash } from "crypto";

type Row = Record<string, any>;

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function cuid(prefix = "mock"): string {
  return `${prefix}_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`;
}

interface Store {
  profile: Row[];
  setting: Row[];
  partner: Row[];
  partnerIntegration: Row[];
  category: Row[];
  product: Row[];
  productMedia: Row[];
  productOffer: Row[];
  commissionRule: Row[];
  campaign: Row[];
  clickEvent: Row[];
  conversion: Row[];
  commissionTransaction: Row[];
  crmContact: Row[];
  crmActivity: Row[];
  consentRecord: Row[];
  aiAsset: Row[];
  socialPost: Row[];
  importJob: Row[];
  auditLog: Row[];
  exchangeRate: Row[];
  emailLog: Row[];
}

function createInitialStore(): Store {
  const now = new Date();
  const demoPassword = hashPassword("velmora-demo-2024");

  const profile: Row[] = [
    { id: "prof_owner", email: "admin@velmora.demo", passwordHash: demoPassword, displayName: "Amina (Propriétaire)", role: "owner", locale: "fr", timezone: "UTC", isActive: true, createdAt: now, updatedAt: now },
    { id: "prof_cat", email: "catalogue@velmora.demo", passwordHash: demoPassword, displayName: "Bruno (Catalogue)", role: "catalog_manager", locale: "fr", timezone: "UTC", isActive: true, createdAt: now, updatedAt: now },
    { id: "prof_mkt", email: "marketing@velmora.demo", passwordHash: demoPassword, displayName: "Chloé (Marketing)", role: "marketing_editor", locale: "fr", timezone: "UTC", isActive: true, createdAt: now, updatedAt: now },
    { id: "prof_crm", email: "crm@velmora.demo", passwordHash: demoPassword, displayName: "Djamal (CRM)", role: "crm_manager", locale: "fr", timezone: "UTC", isActive: true, createdAt: now, updatedAt: now },
    { id: "prof_ana", email: "analyste@velmora.demo", passwordHash: demoPassword, displayName: "Elsa (Analyste)", role: "analyst", locale: "fr", timezone: "UTC", isActive: true, createdAt: now, updatedAt: now },
  ];

  const setting: Row[] = [
    { id: "set_1", key: "brand_name", value: "VELMORA LABS", updatedAt: now },
    { id: "set_2", key: "brand_tagline", value: "Découvrez plus. Choisissez mieux." },
    { id: "set_3", key: "brand_logo", value: "/velmora-logo.png", updatedAt: now },
    { id: "set_4", key: "reference_currency", value: "EUR", updatedAt: now },
    { id: "set_5", key: "display_currencies", value: JSON.stringify(["EUR", "USD", "MAD"]), updatedAt: now },
    { id: "set_6", key: "target_countries", value: JSON.stringify(["FR", "BE", "CH", "CA", "MA", "SN", "CI"]), updatedAt: now },
    { id: "set_7", key: "default_language", value: "fr", updatedAt: now },
    { id: "set_8", key: "timezone", value: "UTC", updatedAt: now },
    { id: "set_9", key: "cookie_consent", value: "banner", updatedAt: now },
    { id: "set_10", key: "demo_mode_notice", value: "Catalogue de démonstration — les vendeurs, produits et statistiques affichés sont fictifs et marqués DÉMO.", updatedAt: now },
    { id: "set_11", key: "outbound_notice", value: "VELMORA LABS regroupe des produits de plusieurs vendeurs dans sept univers. Lorsque vous cliquez sur « Voir l'offre », vous êtes redirigé vers le site du vendeur, où l'achat s'effectue. La redirection est mesurée de façon strictement anonyme.", updatedAt: now },
    { id: "set_12", key: "ai_monthly_quota", value: "200", updatedAt: now },
  ];

  const categoriesData = [
    { id: "cat_numerique", slug: "numerique", name: "Produits numériques", icon: "FileText", sortOrder: 1, description: "E-books, PDF, modèles Excel, templates, ressources créatives, logiciels et sites web." },
    { id: "cat_formations", slug: "formations", name: "Formations", icon: "GraduationCap", sortOrder: 2, description: "Cours en ligne, programmes professionnels et ressources pédagogiques." },
    { id: "cat_abonnements", slug: "abonnements", name: "Abonnements & SaaS", icon: "RefreshCw", sortOrder: 3, description: "SaaS, outils de productivité, services numériques et adhésions de vendeurs." },
    { id: "cat_maison", slug: "maison", name: "Maison", icon: "Lamp", sortOrder: 4, description: "Accessoires, mobilier, décoration et électroménager." },
    { id: "cat_electronique", slug: "electronique", name: "Électronique", icon: "Cpu", sortOrder: 5, description: "Téléphones, ordinateurs, accessoires et objets connectés." },
    { id: "cat_immobilier", slug: "immobilier", name: "Immobilier", icon: "Building2", sortOrder: 6, description: "Maisons, appartements, terrains et annonces de vendeurs vérifiés." },
    { id: "cat_vehicules", slug: "vehicules", name: "Véhicules", icon: "Car", sortOrder: 7, description: "Voitures, motos et offres de vendeurs vérifiés." },
  ];
  const category: Row[] = categoriesData.map((c) => ({ ...c, isActive: true, createdAt: now, updatedAt: now }));

  const partnersData = [
    { id: "part_demo-market", name: "Boutique Démo — Marché Général", slug: "demo-market", programType: "affiliate", ruleType: "percentage", rate: 5, countries: ["FR", "BE", "CH", "CA", "MA"] },
    { id: "part_demo-tech", name: "Boutique Démo — TechStore", slug: "demo-tech", programType: "affiliate", ruleType: "percentage", rate: 3.5, countries: ["FR", "BE", "LU"] },
    { id: "part_demo-training", name: "Boutique Démo — Formations Pro", slug: "demo-training", programType: "affiliate", ruleType: "unknown", rate: null, countries: ["FR", "CA", "SN", "CI"] },
    { id: "part_demo-listings", name: "Boutique Démo — Annonces Immo & Auto", slug: "demo-listings", programType: "direct", ruleType: "fixed", rate: null, countries: ["FR", "MA", "TN"] },
  ];
  const partner: Row[] = partnersData.map((p) => ({
    id: p.id,
    name: p.name,
    website: `https://example.com/${p.slug}`,
    programType: p.programType,
    status: "active",
    documentationUrl: null,
    supportedCountries: JSON.stringify(p.countries),
    allowedDomains: JSON.stringify(["example.com"]),
    isDemo: true,
    note: "Vendeur fictif de démonstration — aucune offre réelle connectée.",
    trackingTemplate: null,
    trackingDocUrl: null,
    createdAt: now,
    updatedAt: now,
  }));

  const commissionRule: Row[] = partnersData.map((p, idx) => ({
    id: `cr_${idx + 1}`,
    partnerId: p.id,
    offerId: null,
    ruleType: p.ruleType,
    rate: p.rate,
    fixedAmountCents: null,
    currency: "EUR",
    validFrom: now,
    validTo: null,
    termsUrl: null,
    note: p.ruleType === "unknown" ? "Taux non communiqué par le vendeur — affiché « inconnu »." : "Règle de démonstration.",
    createdAt: now,
  }));

  const partnerIntegration: Row[] = partnersData.map((p, idx) => ({
    id: `pi_${idx + 1}`,
    partnerId: p.id,
    integrationType: "csv",
    encryptedSecretRef: null,
    lastSyncAt: null,
    status: "not_configured",
    statusDetail: "Aucune clé API ni flux configuré. Import CSV manuel disponible.",
    createdAt: now,
    updatedAt: now,
  }));

  const productsSeed = [
    {
      title: "Guide Productivité 2025 — E-book", slug: "guide-productivite-2025-ebook", category: "numerique", productType: "digital",
      short: "E-book de 180 pages avec méthodes et modèles prêts à l'emploi.",
      description: "E-book complet de 180 pages réunissant des méthodes de gestion du temps, des modèles de planification et des exercices progressifs. Format PDF avec mises à jour annuelles du contenu. Livraison numérique immédiate sur le site du vendeur.",
      priceCents: 1499, currency: "EUR", image: "/demo/ebook-productivite.png",
      partner: "demo-market", externalId: "DM-EBOOK-001",
      features: [{ label: "Format", value: "PDF, 180 pages" }, { label: "Langue", value: "Français" }, { label: "Mise à jour", value: "Annuelle" }],
    },
    {
      title: "Pack 120 Templates Notion", slug: "pack-120-templates-notion", category: "numerique", productType: "digital",
      short: "Modèles Notion : projets, finances, contenus, CRM simple.",
      description: "Collection de 120 modèles Notion dupliquables en un clic : suivi de projets, budget personnel, calendrier éditorial, mini-CRM et prise de notes. Compatible Notion gratuit et payant. Lien de duplication fourni par le vendeur après achat.",
      priceCents: 2900, currency: "EUR", image: "/demo/templates-notion.png",
      partner: "demo-market", externalId: "DM-NOTION-002",
      features: [{ label: "Contenu", value: "120 modèles" }, { label: "Compatibilité", value: "Notion gratuit & plus" }, { label: "Livraison", value: "Duplication immédiate" }],
    },
    {
      title: "Formation Marketing Digital Avancé", slug: "formation-marketing-digital-avance", category: "formations", productType: "training",
      short: "24 h de vidéo, projets pratiques et certificat de fin.",
      description: "Programme en ligne de 24 heures : stratégie de contenu, publicité payante, SEO et analyse de données. Comprend 8 études de cas, des modèles de campagnes et un accès à une communauté d'apprenants. Accès au programme et paiement traités par le vendeur.",
      priceCents: 19900, currency: "EUR", image: "/demo/formation-marketing.png",
      partner: "demo-training", externalId: "TR-FORM-010",
      features: [{ label: "Durée", value: "24 h de vidéo" }, { label: "Accès", value: "12 mois" }, { label: "Certificat", value: "Oui" }],
    },
    {
      title: "Cours Excel pour Professionnels", slug: "cours-excel-professionnels", category: "formations", productType: "training",
      short: "Maîtrisez TCD, Power Query et automatisation en 15 h.",
      description: "Formation ciblée sur les usages professionnels d'Excel : tableaux croisés dynamiques, Power Query, formules avancées et automatisation de rapports. Exercices corrigés et fichiers de pratique inclus.",
      priceCents: 8900, currency: "EUR", image: "/demo/cours-excel.png",
      partner: "demo-training", externalId: "TR-FORM-011",
      features: [{ label: "Durée", value: "15 h" }, { label: "Niveau", value: "Intermédiaire à avancé" }, { label: "Fichiers", value: "Exercices inclus" }],
    },
    {
      title: "Logiciel SaaS de gestion de projet", slug: "saas-gestion-de-projet", category: "abonnements", productType: "subscription",
      short: "Tableaux Kanban, suivi du temps et rapports — jusqu'à 10 utilisateurs.",
      description: "Abonnement mensuel à un outil de gestion de projet : tableaux Kanban, diagrammes de charge, suivi du temps et rapports exportables. Essai de 14 jours disponible via le vendeur. Prix affiché par utilisateur et par mois.",
      priceCents: 1900, currency: "EUR", priceNote: "par mois / utilisateur", image: "/demo/saas-gestion.png",
      partner: "demo-market", externalId: "DM-SAAS-020",
      features: [{ label: "Essai", value: "14 jours" }, { label: "Utilisateurs", value: "Jusqu'à 10 inclus" }, { label: "Support", value: "E-mail 24/7" }],
    },
    {
      title: "Service VPN Premium", slug: "service-vpn-premium", category: "abonnements", productType: "subscription",
      short: "Chiffrement AES-256, 60 pays, 5 appareils simultanés.",
      description: "Abonnement VPN avec chiffrement AES-256, serveurs dans 60 pays, politique zéro journal auditée et 5 connexions simultanées. Applications Windows, macOS, iOS et Android. La souscription s'effectue sur le site du vendeur.",
      priceCents: 999, currency: "EUR", priceNote: "par mois", image: "/demo/vpn-securite.png",
      partner: "demo-tech", externalId: "TS-VPN-030",
      features: [{ label: "Serveurs", value: "60 pays" }, { label: "Appareils", value: "5 simultanés" }, { label: "Journaux", value: "Politique zéro journal" }],
    },
    {
      title: "Lampe de bureau design LED", slug: "lampe-bureau-design-led", category: "maison", productType: "home",
      short: "Éclairage réglable 2700–6000 K, bras articulé, USB-C.",
      description: "Lampe de bureau LED avec température de couleur réglable de 2700 K à 6000 K, luminosité par paliers, bras articulé en aluminium et alimentation USB-C. Garantie fabricant de 2 ans selon les conditions du vendeur.",
      priceCents: 4990, currency: "EUR", image: "/demo/lampe-bureau.png",
      partner: "demo-market", externalId: "DM-HOME-040",
      features: [{ label: "Matériau", value: "Aluminium" }, { label: "Alimentation", value: "USB-C" }, { label: "Garantie", value: "2 ans" }],
    },
    {
      title: "Organiseur modulaire de cuisine", slug: "organiseur-modulaire-cuisine", category: "maison", productType: "home",
      short: "8 contenants hermétiques empilables, sans BPA.",
      description: "Système d'organisation de placard avec 8 contenants hermétiques empilables, étiquettes incluses et matériaux sans BPA. Compatible lave-vaisselle pour les corps de contenants.",
      priceCents: 3490, currency: "EUR", image: "/demo/organiseur-cuisine.png",
      partner: "demo-market", externalId: "DM-HOME-041",
      features: [{ label: "Contenu", value: "8 contenants" }, { label: "Empilable", value: "Oui" }, { label: "Entretien", value: "Lave-vaisselle (corps)" }],
    },
    {
      title: "Écouteurs sans fil Pro", slug: "ecouteurs-sans-fil-pro", category: "electronique", productType: "electronics",
      short: "Réduction de bruit active, 30 h d'autonomie avec boîtier.",
      description: "Écouteurs true wireless avec réduction de bruit active, Bluetooth 5.3, autonomie de 8 h (30 h avec le boîtier) et certification IPX5. Deux coloris disponibles selon le stock du vendeur.",
      priceCents: 7900, currency: "EUR", image: "/demo/ecouteurs-sans-fil.png",
      partner: "demo-tech", externalId: "TS-AUDIO-050",
      features: [{ label: "Bluetooth", value: "5.3" }, { label: "Autonomie", value: "8 h / 30 h avec boîtier" }, { label: "Résistance", value: "IPX5" }],
    },
    {
      title: "Clavier mécanique compact 75 %", slug: "clavier-mecanique-compact-75", category: "electronique", productType: "electronics",
      short: "Switches interchangeables, rétroéclairage RVB, sans fil.",
      description: "Clavier mécanique au format 75 % avec switches interchangeables à chaud, rétroéclairage RVB par touche, double mode sans fil (2,4 GHz / Bluetooth) et câble USB-C détachable.",
      priceCents: 12900, currency: "EUR", image: "/demo/clavier-mecanique.png",
      partner: "demo-tech", externalId: "TS-CLAV-051",
      features: [{ label: "Format", value: "75 %" }, { label: "Switches", value: "Hot-swap" }, { label: "Connexion", value: "2,4 GHz / BT / USB-C" }],
    },
    {
      title: "Appartement T3 rénové — Lyon 6e", slug: "appartement-t3-lyon-6e", category: "immobilier", productType: "real_estate",
      short: "68 m², 2 chambres, balcon, proche metro — annonce du vendeur.",
      description: "Appartement de type 3 de 68 m² entièrement rénové : séjour lumineux, deux chambres, cuisine équipée, balcon et cave. Immeuble de standing de 1930 avec ascenseur. Les fourchettes de prix sont indicatives ; toute visite s'organise avec le vendeur après demande de renseignements.",
      priceMin: 29900000, priceMax: 31500000, currency: "EUR", image: "/demo/appartement-t3.png",
      partner: "demo-listings", externalId: "LA-IMMO-100", allowInquiry: true,
      features: [{ label: "Surface", value: "68 m²" }, { label: "Pièces", value: "T3, 2 chambres" }, { label: "Extérieur", value: "Balcon" }],
    },
    {
      title: "Villa contemporaine avec piscine — Marrakech", slug: "villa-contemporaine-marrakech", category: "immobilier", productType: "real_estate",
      short: "240 m² habitables, 4 chambres, jardin paysager.",
      description: "Villa contemporaine de 240 m² sur un terrain de 800 m² : quatre chambres avec salles d'eau, séjour double hauteur, piscine chauffée et jardin paysager. Fourchette de prix indicative ; le dossier complet est transmis par le vendeur après demande.",
      priceMin: 89000000, priceMax: 98000000, currency: "EUR", image: "/demo/villa-piscine.png",
      partner: "demo-listings", externalId: "LA-IMMO-101", allowInquiry: true,
      features: [{ label: "Surface", value: "240 m²" }, { label: "Terrain", value: "800 m²" }, { label: "Piscine", value: "Chauffée" }],
    },
    {
      title: "Citadine électrique 100 % électrique", slug: "citadine-electrique-annonce", category: "vehicules", productType: "vehicle",
      short: "Autonomie 320 km WLTP, recharge rapide DC.",
      description: "Citadine électrique d'occasion récente avec autonomie WLTP de 320 km, charge rapide DC jusqu'à 100 kW, historique d'entretien complet et garantie constructeur restante. Le prix final dépend des options et de la disponibilité du véhicule chez le vendeur.",
      priceMin: 1890000, priceMax: 2190000, currency: "EUR", image: "/demo/voiture-electrique.png",
      partner: "demo-listings", externalId: "LA-AUTO-200", allowInquiry: true,
      features: [{ label: "Autonomie", value: "320 km WLTP" }, { label: "Recharge", value: "DC 100 kW" }, { label: "Historique", value: "Entretien complet" }],
    },
    {
      title: "Scooter électrique 125 équivalent", slug: "scooter-electrique-125-equivalent", category: "vehicules", productType: "vehicle",
      short: "90 km d'autonomie, batterie amovible, freins ABS.",
      description: "Scooter électrique équivalent 125 cm³ : batterie amovible de 3,4 kWh, autonomie annoncée de 90 km en cycle urbain, freins ABS et connectivité mobile. Immatriculation et livraison à organiser avec le vendeur.",
      priceMin: 420000, priceMax: 490000, currency: "EUR", image: "/demo/scooter-electrique.png",
      partner: "demo-listings", externalId: "LA-AUTO-201", allowInquiry: true,
      features: [{ label: "Autonomie", value: "90 km urbain" }, { label: "Batterie", value: "3,4 kWh amovible" }, { label: "Sécurité", value: "ABS" }],
    },
  ];

  const product: Row[] = [];
  const productMedia: Row[] = [];
  const productOffer: Row[] = [];

  productsSeed.forEach((p, idx) => {
    const id = `prod_${idx + 1}`;
    const createdAt = new Date(now.getTime() - (productsSeed.length - idx) * 60_000);
    product.push({
      id,
      categoryId: `cat_${p.category}`,
      title: p.title,
      slug: p.slug,
      shortDescription: p.short,
      description: p.description,
      status: "published",
      productType: p.productType,
      language: "fr",
      countries: JSON.stringify(["FR", "BE", "CH", "MA", "CA"]),
      features: JSON.stringify(p.features),
      priceMinCents: p.priceMin ?? p.priceCents ?? null,
      priceMaxCents: p.priceMax ?? p.priceCents ?? null,
      currency: p.currency,
      priceNote: p.priceNote ?? null,
      allowInquiry: p.allowInquiry ?? false,
      isDemo: true,
      createdAt,
      updatedAt: createdAt,
    });
    productMedia.push({
      id: `pm_${idx + 1}`,
      productId: id,
      url: p.image,
      altText: p.title,
      sortOrder: 0,
    });
    productOffer.push({
      id: `offer_${idx + 1}`,
      productId: id,
      partnerId: `part_${p.partner}`,
      externalId: p.externalId,
      destinationUrl: `https://example.com/go/${p.externalId}`,
      priceCents: p.priceMin ?? p.priceCents ?? null,
      currency: p.currency,
      availability: "in_stock",
      lastSyncedAt: new Date(now.getTime() - 86_400_000 * 2),
      isActive: true,
      urlCheckedAt: new Date(now.getTime() - 86_400_000),
      urlCheckStatus: "ok",
      createdAt,
      updatedAt: createdAt,
    });
  });

  const campaign: Row[] = [
    { id: "camp_1", name: "Démo — Campagne TikTok Tech", channel: "social", objective: "Notoriété", targetCountry: "FR", status: "active", isDemo: true, startAt: new Date(now.getTime() - 86400000 * 60), endAt: null, createdAt: now, updatedAt: now },
    { id: "camp_2", name: "Démo — Newsletter Mensuelle", channel: "email", objective: "Conversion", targetCountry: "FR", status: "active", isDemo: true, startAt: new Date(now.getTime() - 86400000 * 60), endAt: null, createdAt: now, updatedAt: now },
    { id: "camp_3", name: "Démo — Guide SEO Comparatifs", channel: "content", objective: "Trafic organique", targetCountry: "MA", status: "active", isDemo: true, startAt: new Date(now.getTime() - 86400000 * 60), endAt: null, createdAt: now, updatedAt: now },
  ];

  const clickEvent: Row[] = [];
  for (let i = 0; i < 60; i++) {
    const offer = productOffer[i % productOffer.length];
    const clickedAt = new Date(now.getTime() - (i % 25) * 86_400_000 - i * 1000);
    clickEvent.push({
      id: `clk_${i + 1}`,
      offerId: offer.id,
      partnerId: offer.partnerId,
      campaignId: campaign[i % campaign.length].id,
      clickedAt,
      anonymousSessionId: createHash("sha256").update(`seed-${i}`).digest("hex").slice(0, 12),
      subId: `sub_${(i % 4) + 1}`,
      countryCoarse: ["FR", "BE", "MA", "CA", "CH"][i % 5],
      referrer: null,
      isDemo: true,
    });
  }

  const conversion: Row[] = [];
  const commissionTransaction: Row[] = [];
  const convStatuses = ["pending", "confirmed", "paid", "estimated", "cancelled"];
  for (let i = 0; i < 12; i++) {
    const offer = productOffer[i % productOffer.length];
    const status = convStatuses[i % convStatuses.length];
    const orderValueCents = 4900 + i * 2500;
    const commissionAmountCents = Math.round(orderValueCents * 0.05);
    const reportedAt = new Date(now.getTime() - (i + 1) * 86_400_000 * 2);
    const convId = `conv_${i + 1}`;
    conversion.push({
      id: convId,
      partnerId: offer.partnerId,
      externalConversionId: `DEMO-CONV-${String(i + 1).padStart(4, "0")}`,
      offerId: offer.id,
      reportedAt,
      status,
      orderValueCents,
      orderCurrency: "EUR",
      commissionAmountCents,
      commissionCurrency: "EUR",
      sourceReportId: "demo-csv-import",
      isDemo: true,
      note: "Conversion de démonstration.",
      createdAt: reportedAt,
    });
    commissionTransaction.push({
      id: `tx_${i + 1}`,
      conversionId: convId,
      eventType: status,
      amountCents: commissionAmountCents,
      currency: "EUR",
      occurredAt: reportedAt,
      externalReference: `DEMO-TX-${i + 1}`,
      notes: "Événement de démonstration.",
    });
  }

  const crmContact: Row[] = [
    { id: "crm_1", name: "Sarah Benali", email: "sarah.benali@example-mail.test", phone: null, country: "FR", language: "fr", status: "qualified", source: "inquiry", sourceProductId: "prod_11", sourceCampaignId: null, consentStatus: "granted", consentPurpose: "Réponses aux demandes", consentAt: now, tags: JSON.stringify(["inquiry", "demo"]), notes: null, isDemo: true, anonymizedAt: null, createdAt: now, updatedAt: now },
    { id: "crm_2", name: "Thomas Girard", email: "t.girard@example-mail.test", phone: null, country: "BE", language: "fr", status: "in_discussion", source: "contact_form", sourceProductId: null, sourceCampaignId: null, consentStatus: "granted", consentPurpose: "Réponses aux demandes", consentAt: now, tags: JSON.stringify(["contact_form", "demo"]), notes: null, isDemo: true, anonymizedAt: null, createdAt: now, updatedAt: now },
  ];

  return {
    profile,
    setting,
    partner,
    partnerIntegration,
    category,
    product,
    productMedia,
    productOffer,
    commissionRule,
    campaign,
    clickEvent,
    conversion,
    commissionTransaction,
    crmContact,
    crmActivity: [],
    consentRecord: [],
    aiAsset: [],
    socialPost: [],
    importJob: [],
    auditLog: [],
    exchangeRate: [],
    emailLog: [],
  };
}

function matchesFilter(row: Row, where: Row | undefined, store: Store, tableName: keyof Store): boolean {
  if (!where) return true;
  for (const [key, cond] of Object.entries(where)) {
    if (cond === undefined) continue;
    if (key === "OR" && Array.isArray(cond)) {
      if (!cond.some((sub) => matchesFilter(row, sub, store, tableName))) return false;
      continue;
    }
    if (key === "AND" && Array.isArray(cond)) {
      if (!cond.every((sub) => matchesFilter(row, sub, store, tableName))) return false;
      continue;
    }
    if (key === "NOT") {
      if (matchesFilter(row, cond, store, tableName)) return false;
      continue;
    }

    // Relation filters (e.g. category: { slug: "..." })
    if (key === "category" && tableName === "product" && cond && typeof cond === "object") {
      const cat = store.category.find((c) => c.id === row.categoryId);
      if (!cat || !matchesFilter(cat, cond, store, "category")) return false;
      continue;
    }
    if (key === "partner" && cond && typeof cond === "object") {
      const p = store.partner.find((x) => x.id === row.partnerId);
      if (!p || !matchesFilter(p, cond, store, "partner")) return false;
      continue;
    }
    if (key === "product" && cond && typeof cond === "object") {
      const p = store.product.find((x) => x.id === row.productId);
      if (!p || !matchesFilter(p, cond, store, "product")) return false;
      continue;
    }

    // Compound unique keys
    if (key === "baseCurrency_quoteCurrency" && cond && typeof cond === "object") {
      if (row.baseCurrency !== cond.baseCurrency || row.quoteCurrency !== cond.quoteCurrency) return false;
      continue;
    }
    if (key === "partnerId_externalId" && cond && typeof cond === "object") {
      if (row.partnerId !== cond.partnerId || row.externalId !== cond.externalId) return false;
      continue;
    }
    if (key === "partnerId_externalConversionId" && cond && typeof cond === "object") {
      if (row.partnerId !== cond.partnerId || row.externalConversionId !== cond.externalConversionId) return false;
      continue;
    }

    const val = row[key];
    if (cond === null || typeof cond !== "object" || cond instanceof Date) {
      if (cond instanceof Date && val instanceof Date) {
        if (val.getTime() !== cond.getTime()) return false;
      } else if (val !== cond) {
        return false;
      }
      continue;
    }

    // Prisma filter operators
    if ("equals" in cond && val !== cond.equals) return false;
    if ("not" in cond && val === cond.not) return false;
    if ("in" in cond && Array.isArray(cond.in) && !cond.in.includes(val)) return false;
    if ("notIn" in cond && Array.isArray(cond.notIn) && cond.notIn.includes(val)) return false;
    if ("contains" in cond) {
      const s = String(val ?? "").toLowerCase();
      const needle = String(cond.contains ?? "").toLowerCase();
      if (!s.includes(needle)) return false;
    }
    if ("startsWith" in cond) {
      if (!String(val ?? "").startsWith(String(cond.startsWith ?? ""))) return false;
    }
    if ("endsWith" in cond) {
      if (!String(val ?? "").endsWith(String(cond.endsWith ?? ""))) return false;
    }
    if ("gte" in cond) {
      const t = cond.gte instanceof Date ? cond.gte.getTime() : cond.gte;
      const v = val instanceof Date ? val.getTime() : val;
      if (v == null || v < t) return false;
    }
    if ("gt" in cond) {
      const t = cond.gt instanceof Date ? cond.gt.getTime() : cond.gt;
      const v = val instanceof Date ? val.getTime() : val;
      if (v == null || v <= t) return false;
    }
    if ("lte" in cond) {
      const t = cond.lte instanceof Date ? cond.lte.getTime() : cond.lte;
      const v = val instanceof Date ? val.getTime() : val;
      if (v == null || v > t) return false;
    }
    if ("lt" in cond) {
      const t = cond.lt instanceof Date ? cond.lt.getTime() : cond.lt;
      const v = val instanceof Date ? val.getTime() : val;
      if (v == null || v >= t) return false;
    }
  }
  return true;
}

function sortRows(rows: Row[], orderBy: Row | Row[] | undefined): Row[] {
  if (!orderBy) return rows;
  const specs = Array.isArray(orderBy) ? orderBy : [orderBy];
  return [...rows].sort((a, b) => {
    for (const spec of specs) {
      for (const [k, dir] of Object.entries(spec)) {
        const av = a[k] instanceof Date ? a[k].getTime() : a[k];
        const bv = b[k] instanceof Date ? b[k].getTime() : b[k];
        if (av === bv) continue;
        if (av == null) return 1;
        if (bv == null) return -1;
        const cmp = av < bv ? -1 : 1;
        return dir === "desc" ? -cmp : cmp;
      }
    }
    return 0;
  });
}

function hydrateRelations(row: Row, include: Row | undefined, select: Row | undefined, store: Store, tableName: keyof Store): Row {
  let out: Row = { ...row };

  if (include) {
    if (include._count?.select) {
      const countObj: Row = {};
      for (const [rel, relCfg] of Object.entries(include._count.select as Row)) {
        const relWhere = typeof relCfg === "object" && relCfg?.where ? relCfg.where : undefined;
        if (tableName === "category" && rel === "products") {
          countObj.products = store.product.filter((p) => p.categoryId === row.id && matchesFilter(p, relWhere, store, "product")).length;
        } else if (tableName === "campaign" && rel === "clickEvents") {
          countObj.clickEvents = store.clickEvent.filter((c) => c.campaignId === row.id).length;
        } else if (tableName === "partner") {
          if (rel === "offers") countObj.offers = store.productOffer.filter((o) => o.partnerId === row.id).length;
          if (rel === "clickEvents") countObj.clickEvents = store.clickEvent.filter((c) => c.partnerId === row.id).length;
          if (rel === "conversions") countObj.conversions = store.conversion.filter((c) => c.partnerId === row.id).length;
        } else if (tableName === "product") {
          if (rel === "offers") countObj.offers = store.productOffer.filter((o) => o.productId === row.id).length;
          if (rel === "inquiries") countObj.inquiries = store.crmContact.filter((c) => c.sourceProductId === row.id).length;
        } else {
          countObj[rel] = 0;
        }
      }
      out._count = countObj;
    }

    for (const [rel, cfg] of Object.entries(include)) {
      if (rel === "_count" || !cfg) continue;
      const subInc = typeof cfg === "object" ? cfg.include : undefined;
      const subSel = typeof cfg === "object" ? cfg.select : undefined;
      const subWhere = typeof cfg === "object" ? cfg.where : undefined;
      const subOrder = typeof cfg === "object" ? cfg.orderBy : undefined;
      const subTake = typeof cfg === "object" ? cfg.take : undefined;

      if (rel === "category") {
        const c = store.category.find((x) => x.id === row.categoryId) || null;
        out.category = c ? hydrateRelations(c, subInc, subSel, store, "category") : null;
      } else if (rel === "partner") {
        const p = store.partner.find((x) => x.id === row.partnerId) || null;
        out.partner = p ? hydrateRelations(p, subInc, subSel, store, "partner") : null;
      } else if (rel === "product") {
        const p = store.product.find((x) => x.id === row.productId) || null;
        out.product = p ? hydrateRelations(p, subInc, subSel, store, "product") : null;
      } else if (rel === "sourceProduct") {
        const p = store.product.find((x) => x.id === row.sourceProductId) || null;
        out.sourceProduct = p ? hydrateRelations(p, subInc, subSel, store, "product") : null;
      } else if (rel === "offer") {
        const o = store.productOffer.find((x) => x.id === row.offerId) || null;
        out.offer = o ? hydrateRelations(o, subInc, subSel, store, "productOffer") : null;
      } else if (rel === "media" && tableName === "product") {
        let items = store.productMedia.filter((m) => m.productId === row.id && matchesFilter(m, subWhere, store, "productMedia"));
        items = sortRows(items, subOrder);
        if (typeof subTake === "number") items = items.slice(0, subTake);
        out.media = items.map((m) => hydrateRelations(m, subInc, subSel, store, "productMedia"));
      } else if (rel === "offers" && tableName === "product") {
        let items = store.productOffer.filter((o) => o.productId === row.id && matchesFilter(o, subWhere, store, "productOffer"));
        items = sortRows(items, subOrder);
        if (typeof subTake === "number") items = items.slice(0, subTake);
        out.offers = items.map((o) => hydrateRelations(o, subInc, subSel, store, "productOffer"));
      } else if (rel === "commissionRules" && tableName === "partner") {
        out.commissionRules = store.commissionRule.filter((r) => r.partnerId === row.id);
      } else if (rel === "integrations" && tableName === "partner") {
        out.integrations = store.partnerIntegration.filter((r) => r.partnerId === row.id);
      } else if (rel === "activities" && tableName === "crmContact") {
        out.activities = sortRows(store.crmActivity.filter((a) => a.contactId === row.id), subOrder);
      } else if (rel === "transactions" && tableName === "conversion") {
        out.transactions = store.commissionTransaction.filter((t) => t.conversionId === row.id);
      }
    }
  }

  if (select) {
    const picked: Row = {};
    for (const [k, v] of Object.entries(select)) {
      if (!v) continue;
      if (k === "product" || k === "partner" || k === "category" || k === "offer") {
        const hydrated = hydrateRelations(row, { [k]: v }, undefined, store, tableName);
        picked[k] = hydrated[k];
      } else {
        picked[k] = out[k];
      }
    }
    return picked;
  }

  return out;
}

function createDelegate(store: Store, tableName: keyof Store) {
  const getTable = () => store[tableName];

  return {
    async findMany(args: Row = {}) {
      let rows = getTable().filter((r) => matchesFilter(r, args.where, store, tableName));
      rows = sortRows(rows, args.orderBy);
      const skip = typeof args.skip === "number" ? args.skip : 0;
      const take = typeof args.take === "number" ? args.take : rows.length;
      return rows.slice(skip, skip + take).map((r) => hydrateRelations(r, args.include, args.select, store, tableName));
    },
    async findFirst(args: Row = {}) {
      let rows = getTable().filter((r) => matchesFilter(r, args.where, store, tableName));
      rows = sortRows(rows, args.orderBy);
      const hit = rows[0];
      return hit ? hydrateRelations(hit, args.include, args.select, store, tableName) : null;
    },
    async findUnique(args: Row = {}) {
      const hit = getTable().find((r) => matchesFilter(r, args.where, store, tableName));
      return hit ? hydrateRelations(hit, args.include, args.select, store, tableName) : null;
    },
    async count(args: Row = {}) {
      return getTable().filter((r) => matchesFilter(r, args.where, store, tableName)).length;
    },
    async create(args: Row = {}) {
      const now = new Date();
      const data = { ...(args.data || {}) };
      const id = data.id || cuid(String(tableName).slice(0, 4));
      const created: Row = {
        id,
        createdAt: data.createdAt || now,
        updatedAt: data.updatedAt || now,
        ...data,
      };
      // Handle nested media: { create: [...] } on Product
      if (tableName === "product" && created.media && typeof created.media === "object" && Array.isArray(created.media.create)) {
        for (const m of created.media.create) {
          store.productMedia.push({
            id: cuid("pm"),
            productId: id,
            url: m.url,
            altText: m.altText ?? null,
            sortOrder: m.sortOrder ?? 0,
          });
        }
        delete created.media;
      }
      getTable().push(created);
      return hydrateRelations(created, args.include, args.select, store, tableName);
    },
    async update(args: Row = {}) {
      const idx = getTable().findIndex((r) => matchesFilter(r, args.where, store, tableName));
      if (idx === -1) throw new Error(`Record not found in ${String(tableName)}`);
      const updated = { ...getTable()[idx], ...(args.data || {}), updatedAt: new Date() };
      getTable()[idx] = updated;
      return hydrateRelations(updated, args.include, args.select, store, tableName);
    },
    async updateMany(args: Row = {}) {
      let count = 0;
      const table = getTable();
      for (let i = 0; i < table.length; i++) {
        if (matchesFilter(table[i], args.where, store, tableName)) {
          table[i] = { ...table[i], ...(args.data || {}), updatedAt: new Date() };
          count++;
        }
      }
      return { count };
    },
    async upsert(args: Row = {}) {
      const idx = getTable().findIndex((r) => matchesFilter(r, args.where, store, tableName));
      if (idx !== -1) {
        const updated = { ...getTable()[idx], ...(args.update || {}), updatedAt: new Date() };
        getTable()[idx] = updated;
        return hydrateRelations(updated, args.include, args.select, store, tableName);
      }
      return this.create({ data: args.create, include: args.include, select: args.select });
    },
    async delete(args: Row = {}) {
      const table = getTable();
      const idx = table.findIndex((r) => matchesFilter(r, args.where, store, tableName));
      if (idx === -1) throw new Error(`Record not found in ${String(tableName)}`);
      const [removed] = table.splice(idx, 1);
      return removed;
    },
    async deleteMany(args: Row = {}) {
      const table = getTable();
      const before = table.length;
      const kept = table.filter((r) => !matchesFilter(r, args.where, store, tableName));
      (store[tableName] as Row[]) = kept;
      return { count: before - kept.length };
    },
    async groupBy(args: Row = {}) {
      const by: string[] = Array.isArray(args.by) ? args.by : [args.by];
      const filtered = getTable().filter((r) => matchesFilter(r, args.where, store, tableName));
      const groups = new Map<string, { keyObj: Row; rows: Row[] }>();
      for (const r of filtered) {
        const keyObj: Row = {};
        for (const col of by) keyObj[col] = r[col];
        const sig = JSON.stringify(keyObj);
        if (!groups.has(sig)) groups.set(sig, { keyObj, rows: [] });
        groups.get(sig)!.rows.push(r);
      }
      let result = Array.from(groups.values()).map(({ keyObj, rows }) => {
        const entry: Row = { ...keyObj };
        if (args._count === true) entry._count = rows.length;
        else if (args._count && typeof args._count === "object") {
          entry._count = { _all: rows.length };
          for (const k of Object.keys(args._count)) entry._count[k] = rows.length;
        }
        if (args._sum && typeof args._sum === "object") {
          entry._sum = {};
          for (const k of Object.keys(args._sum)) {
            entry._sum[k] = rows.reduce((acc, r) => acc + (typeof r[k] === "number" ? r[k] : 0), 0);
          }
        }
        return entry;
      });
      if (args.orderBy?._count) {
        const dir = Object.values(args.orderBy._count)[0];
        result.sort((a, b) => {
          const ac = typeof a._count === "number" ? a._count : a._count?._all ?? 0;
          const bc = typeof b._count === "number" ? b._count : b._count?._all ?? 0;
          return dir === "desc" ? bc - ac : ac - bc;
        });
      }
      if (typeof args.take === "number") result = result.slice(0, args.take);
      return result;
    },
  };
}

export function createMockPrisma() {
  const store = createInitialStore();
  const models: Record<string, ReturnType<typeof createDelegate>> = {};
  for (const key of Object.keys(store) as (keyof Store)[]) {
    models[key] = createDelegate(store, key);
  }

  return {
    ...models,
    async $connect() {},
    async $disconnect() {},
    async $transaction(input: any) {
      if (typeof input === "function") return input(models);
      if (Array.isArray(input)) return Promise.all(input);
      return [];
    },
    async $queryRaw(strings: TemplateStringsArray | { strings: string[]; values: any[] }, ...values: any[]) {
      const isTpl = Array.isArray(strings);
      const sql = isTpl ? strings.join(" ") : (strings as { strings: string[] }).strings?.join(" ") || "";
      const vals = isTpl ? values : ((strings as { values: any[] }).values || []);
      const start = vals[0] instanceof Date ? vals[0] : new Date(0);
      const end = vals[1] instanceof Date ? vals[1] : new Date();
      const excludeDemo = sql.includes('"isDemo" = false');

      if (sql.includes('FROM "ClickEvent"') && sql.includes("to_char")) {
        const counts = new Map<string, number>();
        for (const ce of store.clickEvent) {
          if (ce.clickedAt < start || ce.clickedAt > end) continue;
          if (excludeDemo && ce.isDemo) continue;
          const day = (ce.clickedAt as Date).toISOString().slice(0, 10);
          counts.set(day, (counts.get(day) || 0) + 1);
        }
        return Array.from(counts.entries())
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([day, c]) => ({ day, c }));
      }
      if (sql.includes('FROM "Conversion"') && sql.includes("to_char")) {
        const counts = new Map<string, number>();
        for (const cv of store.conversion) {
          if (cv.reportedAt < start || cv.reportedAt > end) continue;
          if (excludeDemo && cv.isDemo) continue;
          const day = (cv.reportedAt as Date).toISOString().slice(0, 10);
          counts.set(day, (counts.get(day) || 0) + 1);
        }
        return Array.from(counts.entries())
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([day, c]) => ({ day, c }));
      }
      if (sql.includes('FROM "ClickEvent" ce')) {
        const counts = new Map<string, number>();
        for (const ce of store.clickEvent) {
          if (ce.clickedAt < start || ce.clickedAt > end) continue;
          if (excludeDemo && ce.isDemo) continue;
          const offer = store.productOffer.find((o) => o.id === ce.offerId);
          const prod = offer ? store.product.find((p) => p.id === offer.productId) : null;
          const cat = prod ? store.category.find((c) => c.id === prod.categoryId) : null;
          if (cat) counts.set(cat.name, (counts.get(cat.name) || 0) + 1);
        }
        return Array.from(counts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, c]) => ({ name, c }));
      }
      if (sql.includes('as "productId"') && sql.includes("SUM(CASE")) {
        const byProd = new Map<string, any>();
        for (const cv of store.conversion) {
          if (cv.reportedAt < start || cv.reportedAt > end) continue;
          if (excludeDemo && cv.isDemo) continue;
          const offer = store.productOffer.find((o) => o.id === cv.offerId);
          const prod = offer ? store.product.find((p) => p.id === offer.productId) : null;
          if (!prod) continue;
          if (!byProd.has(prod.id)) {
            byProd.set(prod.id, {
              productId: prod.id, title: prod.title, slug: prod.slug, isDemo: prod.isDemo,
              total: 0, estimated: 0, pending: 0, confirmed: 0, cancelled: 0, paid: 0, unknown: 0,
            });
          }
          const entry = byProd.get(prod.id);
          entry.total += 1;
          if (cv.status in entry) entry[cv.status] += 1;
        }
        return Array.from(byProd.values()).sort((a, b) => b.total - a.total).slice(0, 8);
      }
      if (sql.includes('SUM(c."commissionAmountCents")')) {
        const byKey = new Map<string, { productId: string; currency: string; total: number }>();
        for (const cv of store.conversion) {
          if (cv.reportedAt < start || cv.reportedAt > end) continue;
          if (excludeDemo && cv.isDemo) continue;
          if (cv.commissionAmountCents == null || !cv.commissionCurrency) continue;
          const offer = store.productOffer.find((o) => o.id === cv.offerId);
          const prod = offer ? store.product.find((p) => p.id === offer.productId) : null;
          if (!prod) continue;
          const key = `${prod.id}|${cv.commissionCurrency}`;
          if (!byKey.has(key)) byKey.set(key, { productId: prod.id, currency: cv.commissionCurrency, total: 0 });
          byKey.get(key)!.total += cv.commissionAmountCents;
        }
        return Array.from(byKey.values());
      }
      return [];
    },
  };
}
