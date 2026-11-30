import fs from 'fs';
import path from 'path';
import type {
  AppStateResponse,
  BigCompany,
  CityId,
  InvestmentOffer,
  InvestorRequest,
  MeetingRequest,
  NotificationItem,
  OwnerLandOffer,
  PortalSource,
} from '../src/types';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const CURRENT_SCHEMA_VERSION = 4;

const CITY_SORT_ORDER: Record<CityId, number> = {
  tangier: 1,
  rabat: 2,
  casablanca: 3,
  agadir: 4,
  marrakech: 5,
};

interface PersistedStore extends AppStateResponse {
  schemaVersion?: number;
}

const INITIAL_INVESTORS: InvestorRequest[] = [
  {
    id: 'inv-tng-res-1',
    investorName: 'CRI Tanger — Residential Subdivision Buyers Desk',
    organization: 'CRI Tanger (Centre Régional d’Investissement)',
    role: 'Regional Real Estate & Urban Land Desk',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    region: 'gulf',
    city: 'tangier',
    landType: 'residential',
    landSizeWanted: '15,000 – 45,000 m² (1.5 – 4.5 Hectares)',
    amountWanted: '$12M – $35M',
    email: 'contact@tangierinvest.com',
    phone: '+212 539 94 60 26',
    linkedin: 'https://www.linkedin.com/company/cri-tanger-tetouan-al-hoceima',
    description: {
      en: 'Gulf housing development groups channeled through CRI Tanger looking to BUY titled urban residential subdivision plots in Malabata and Ghandouri for apartment complexes and gated villa communities.',
      ar: 'مجموعات تطوير سكني خليجية عبر المركز الجهوي للاستثمار بطنجة ترغب في شراء أراضٍ محفظة للتجزئات السكنية في مالاباطا والغندوري لبناء مجمعات شقق وفيلات.',
      fr: 'Groupes immobiliers du Golfe accompagnés par le CRI Tanger souhaitant ACHETER des terrains de lotissement résidentiel titrés à Malabata et Ghandouri.',
    },
    dealStructure: {
      en: 'Direct Land Purchase or Co-Development JV',
      ar: 'شراء مباشر للأرض أو تطوير عقاري مشترك',
      fr: 'Acquisition foncière directe ou co-promotion',
    },
    sourcePortal: 'CRI Tanger',
    sourceUrl: 'https://www.tangierinvest.com',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-tng-tour-2',
    investorName: 'Housers Mediterranean Coastal Desk',
    organization: 'Housers',
    role: 'Southern Europe & Strait Hotel Land Acquisitions',
    country: 'Spain',
    countryCode: 'ES',
    region: 'europe',
    city: 'tangier',
    landType: 'tourism',
    landSizeWanted: '8,000 – 25,000 m²',
    amountWanted: '€6M – €18M',
    email: 'support@housers.com',
    phone: '+34 911 236 668',
    linkedin: 'https://www.linkedin.com/company/housers',
    description: {
      en: 'European hospitality investors evaluating coastal hotel-zoned land along Tangier Bay and Cap Spartel to purchase and build boutique hotels and seafront tourist residences.',
      ar: 'مستثمرون أوروبيون يبحثون عن شراء أراضٍ مصنفة للفنادق على خليج طنجة وكاب سبارطيل لبناء فنادق بوتيك وإقامات سياحية ساحلية.',
      fr: 'Investisseurs européens ciblant l’achat de terrains hôteliers sur la baie de Tanger et Cap Spartel pour hôtels-boutiques et résidences touristiques.',
    },
    dealStructure: {
      en: 'Direct Purchase / Co-Investment Tranche',
      ar: 'شراء مباشر / استثمار مشترك',
      fr: 'Acquisition directe / Co-investissement',
    },
    sourcePortal: 'Housers',
    sourceUrl: 'https://www.housers.com',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-rab-tour-1',
    investorName: 'Qatari Diar — North Africa Hospitality & Urban Desk',
    organization: 'Qatari Diar Real Estate Investment Company',
    role: 'Sovereign Real Estate & Hotel Acquisitions',
    country: 'Qatar',
    countryCode: 'QA',
    region: 'gulf',
    city: 'rabat',
    landType: 'tourism',
    landSizeWanted: '20,000 – 60,000 m² (2 – 6 Hectares)',
    amountWanted: '$30M – $90M',
    email: 'info@qataridiar.com',
    phone: '+974 4497 4444',
    linkedin: 'https://www.linkedin.com/company/qatari-diar',
    description: {
      en: 'Sovereign hospitality and mixed-use developer actively looking to acquire prime hotel and waterfront resort land parcels in Rabat Bouregreg Valley and coastal Harhoura for 5-star flagships.',
      ar: 'شركة تطوير سياحي وعقاري سيادية مهتمة باقتناء أراضٍ فندقية ممتازة في وادي أبي رقراق والهرهورة بالرباط لبناء فنادق 5 نجوم ومشاريع سياحية كبرى.',
      fr: 'Développeur souverain recherchant des terrains hôteliers de premier ordre dans la vallée du Bouregreg et à Harhoura (Rabat) pour hôtels 5 étoiles.',
    },
    dealStructure: {
      en: 'Full Land Acquisition / Sovereign Development',
      ar: 'اقتناء كامل للأرض وتطوير مباشر',
      fr: 'Acquisition foncière intégrale',
    },
    sourcePortal: 'LinkedIn',
    sourceUrl: 'https://www.linkedin.com/company/qatari-diar',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-rab-res-2',
    investorName: 'CGI — Compagnie Générale Immobilière Land Desk',
    organization: 'CGI (CDG Group)',
    role: 'Residential Subdivision & Housing Acquisitions',
    country: 'Morocco / Gulf Co-Investors',
    countryCode: 'MA',
    region: 'gulf',
    city: 'rabat',
    landType: 'residential',
    landSizeWanted: '25,000 – 100,000 m² (2.5 – 10 Hectares)',
    amountWanted: '$18M – $55M',
    email: 'contact@cgi.ma',
    phone: '+212 537 23 94 00',
    linkedin: 'https://www.linkedin.com/company/compagnie-generale-immobiliere-cgi',
    description: {
      en: 'Institutional real estate developer partnering with Gulf capital to purchase titled residential subdivision land in Rabat Souissi and Hay Riad for master-planned housing developments and villas.',
      ar: 'مطور عقاري مؤسسي بشراكة مع مستثمرين خليجيين لشراء أراضٍ مخصصة للتجزئات السكنية في السويسي وحي الرياض بالرباط لإقامة مشاريع سكنية وفيلات.',
      fr: 'Promoteur institutionnel s’associant à des capitaux du Golfe pour acheter des terrains de lotissement résidentiel à Rabat Souissi et Hay Riad.',
    },
    dealStructure: {
      en: 'Direct Land Purchase / Joint Subdivision',
      ar: 'شراء مباشر للأرض / تجزئة سكنية مشتركة',
      fr: 'Achat foncier direct / Lotissement conjoint',
    },
    sourcePortal: 'AMDIE',
    sourceUrl: 'https://www.morocconow.com',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-cas-res-1',
    investorName: 'Exporo European Residential Capital',
    organization: 'Exporo',
    role: 'Residential Subdivision & Housing Platform',
    country: 'Germany',
    countryCode: 'DE',
    region: 'europe',
    city: 'casablanca',
    landType: 'residential',
    landSizeWanted: '10,000 – 30,000 m² (1 – 3 Hectares)',
    amountWanted: '€10M – €40M',
    email: 'info@exporo.com',
    phone: '+49 40 210 9173 00',
    linkedin: 'https://www.linkedin.com/company/exporo',
    description: {
      en: 'European residential real estate buyers targeting prime titled land parcels in Anfa, Bouskoura, and Dar Bouazza to construct multi-family apartment subdivisions and housing developments.',
      ar: 'مستثمرون أوروبيون يبحثون عن شراء أراضٍ محفظة في أنفا وبوسكورة ودار بوعزة لبناء تجزئات سكنية وعمارات شقق حديثة.',
      fr: 'Acheteurs européens ciblant des terrains titrés à Anfa, Bouskoura et Dar Bouazza pour des lotissements d’appartements et programmes résidentiels.',
    },
    dealStructure: {
      en: 'Co-Development Equity / Land Acquisition',
      ar: 'تمويل تطوير مشترك / اقتناء الأرض',
      fr: 'Co-promotion / Acquisition foncière',
    },
    sourcePortal: 'Exporo',
    sourceUrl: 'https://www.exporo.com',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-cas-res-2',
    investorName: 'CRI Casablanca — Urban Housing & Land Buyers',
    organization: 'CRI Casablanca (Casainvest)',
    role: 'Regional Land & Housing Investment Desk',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    region: 'gulf',
    city: 'casablanca',
    landType: 'residential',
    landSizeWanted: '20,000 – 80,000 m² (2 – 8 Hectares)',
    amountWanted: '$20M – $65M',
    email: 'contact@casainvest.ma',
    phone: '+212 522 48 18 88',
    linkedin: 'https://www.linkedin.com/company/cri-casablanca-settat',
    description: {
      en: 'Saudi and Gulf housing developers registered with CRI Casablanca seeking to buy large residential subdivision tracts in Casablanca-Settat for master-planned apartment districts and villa compounds.',
      ar: 'مطورو إسكان من السعودية والخليج مسجلون لدى المركز الجهوي للاستثمار بالدار البيضاء يرغبون في شراء أراضٍ سكنية كبيرة لبناء تجزئات شقق ومجمعات فيلات.',
      fr: 'Promoteurs saoudiens et du Golfe inscrits au CRI Casablanca souhaitant acheter de grands terrains de lotissement résidentiel à Casablanca-Settat.',
    },
    dealStructure: {
      en: 'Land Purchase + Master Development JV',
      ar: 'شراء الأرض + شراكة تطوير رئيسية',
      fr: 'Acquisition foncière + JV d’aménagement',
    },
    sourcePortal: 'CRI Casablanca',
    sourceUrl: 'https://www.casainvest.ma',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'reviewed',
  },
  {
    id: 'inv-aga-tour-1',
    investorName: 'SMIT Morocco — Taghazout & Agadir Hotel Land Bank',
    organization: 'SMIT (Société Marocaine d’Ingénierie Touristique)',
    role: 'Hotel Land & Resort Structuring Agency',
    country: 'France',
    countryCode: 'FR',
    region: 'europe',
    city: 'agadir',
    landType: 'tourism',
    landSizeWanted: '3 – 12 Hectares (30,000 – 120,000 m²)',
    amountWanted: '€15M – €55M',
    email: 'contact@smit.gov.ma',
    phone: '+212 537 57 74 00',
    linkedin: 'https://www.linkedin.com/company/smit-maroc',
    description: {
      en: 'French and European hotel operators matched via SMIT Morocco looking for beachfront hotel land in Agadir Founty and Taghazout Bay to build 4-star and 5-star resorts.',
      ar: 'مطورون فندقيون فرنسيون وأوروبيون عبر وكالة SMIT يبحثون عن أراضٍ فندقية شاطئية في فونتي أكادير وخليج تغازوت لبناء منتجعات 4 و5 نجوم.',
      fr: 'Opérateurs hôteliers français et européens via la SMIT recherchant des terrains balnéaires à Agadir Founty et Taghazout Bay pour hôtels-resorts 4-5*.',
    },
    dealStructure: {
      en: 'Direct Acquisition or Joint Resort Development',
      ar: 'اقتناء مباشر أو تطوير منتجع مشترك',
      fr: 'Acquisition directe ou co-développement hôtelier',
    },
    sourcePortal: 'SMIT Morocco',
    sourceUrl: 'https://smit.gov.ma',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
  {
    id: 'inv-mar-tour-1',
    investorName: 'CrowdStreet Hospitality & Hotel Sponsors',
    organization: 'CrowdStreet',
    role: 'Commercial & Hotel Real Estate Marketplace',
    country: 'United States',
    countryCode: 'US',
    region: 'america',
    city: 'marrakech',
    landType: 'tourism',
    landSizeWanted: '2 – 8 Hectares (20,000 – 80,000 m²)',
    amountWanted: '$15M – $50M',
    email: 'info@crowdstreet.com',
    phone: '+1 800 941 6406',
    linkedin: 'https://www.linkedin.com/company/crowdstreet',
    description: {
      en: 'North American hospitality development sponsors seeking hotel-zoned land in Marrakech Palmeraie and Route de l’Ourika to build boutique resort complexes and destination hotels.',
      ar: 'مستثمرون أمريكيون في العقار السياحي يبحثون عن أراضٍ فندقية في نخيل مراكش وطريق أوريكا لبناء مركبات فندقية ومنتجعات.',
      fr: 'Sponsors nord-américains recherchant des terrains hôteliers à Marrakech Palmeraie et Route de l’Ourika pour complexes hôteliers.',
    },
    dealStructure: {
      en: 'Preferred Equity / Sponsor Joint Venture',
      ar: 'تمويل أسهم ممتازة / شراكة مطور',
      fr: 'Capital privilégié / Coentreprise promoteur',
    },
    sourcePortal: 'CrowdStreet',
    sourceUrl: 'https://www.crowdstreet.com',
    discoveredAt: '2026-11-26T08:00:00Z',
    status: 'new',
  },
];

// Real Big Companies in Investment, Consulting, Real Estate, and Construction
const INITIAL_BIG_COMPANIES: BigCompany[] = [
  {
    id: 'bc-cbre',
    name: 'CBRE Morocco',
    country: 'Morocco / Global (USA)',
    cityAddress: 'Angle Boulevard d’Anfa et Rue Jean Jaurès, Quartier Gauthier, Casablanca 20000',
    website: 'https://www.cbre.ma',
    email: 'info@cbre.ma',
    phone: '+212 522 43 06 70',
    field: 'Consulting',
    description: {
      en: 'World’s largest commercial real estate services and investment advisory firm, providing land valuation, hotel & residential feasibility studies, and capital markets brokerage across Casablanca, Rabat, and Tangier.',
      ar: 'أكبر شركة استشارات وخدمات عقارية في العالم، تقدم تقييم الأراضي ودراسات الجدوى الفندقية والسكنية والوساطة الاستثمارية في الدار البيضاء والرباط وطنجة.',
      fr: 'Leader mondial du conseil en immobilier d’entreprise et investissement : valorisation foncière, études de faisabilité hôtelière/résidentielle et courtage grands comptes.',
    },
  },
  {
    id: 'bc-jll',
    name: 'JLL Morocco & North Africa',
    country: 'Morocco / Global (USA)',
    cityAddress: 'Casablanca Finance City (CFC), Tour Crystal 1, Casablanca 20200',
    website: 'https://www.jll-mena.com',
    email: 'jllmena@jll.com',
    phone: '+212 522 95 43 00',
    field: 'Consulting',
    description: {
      en: 'Global real estate consulting and investment management group advising institutional buyers on hotel development plots, master-planned subdivisions, and capital structuring.',
      ar: 'مجموعة استشارات وإدارة استثمارات عقارية عالمية تقدم المشورة للمشترين المؤسسيين حول أراضي الفنادق والتجزئات السكنية الكبرى.',
      fr: 'Groupe mondial de conseil immobilier accompagnant les investisseurs institutionnels sur les terrains hôteliers et les grands lotissements résidentiels.',
    },
  },
  {
    id: 'bc-sgtm',
    name: 'SGTM (Société Générale des Travaux du Maroc)',
    country: 'Morocco',
    cityAddress: '100 Rue Ibnou Moujahid, Quartier Bourgogne, Casablanca 20050',
    website: 'https://www.sgtm-maroc.com',
    email: 'contact@sgtm-maroc.com',
    phone: '+212 522 27 89 00',
    field: 'Construction',
    description: {
      en: 'Leading Moroccan construction and civil engineering corporation executing luxury hotels, residential complexes, marinas, and major infrastructure across Tangier, Rabat, and Casablanca.',
      ar: 'شركة مغربية رائدة في البناء والهندسة المدنية تنفذ الفنادق الفاخرة والمجمعات السكنية والموانئ والبنية التحتية في طنجة والرباط والدار البيضاء.',
      fr: 'Acteur majeur marocain du BTP réalisant hôtels de luxe, ensembles résidentiels, marinas et grands ouvrages à Tanger, Rabat et Casablanca.',
    },
  },
  {
    id: 'bc-tgcc',
    name: 'TGCC (Travaux Généraux de Construction de Casablanca)',
    country: 'Morocco',
    cityAddress: '4 Rue Al Imam Al Mouslim, Oasis, Casablanca 20410',
    website: 'https://www.tgcc.ma',
    email: 'contact@tgcc.ma',
    phone: '+212 522 99 95 00',
    field: 'Construction',
    description: {
      en: 'Publicly listed construction powerhouse specializing in turnkey 5-star hotel resorts, residential tower subdivisions, and commercial landmarks throughout Morocco and West Africa.',
      ar: 'شركة بناء كبرى مدرجة في البورصة متخصصة في تسليم الفنادق والمنتجعات 5 نجوم والأبراج والتجزئات السكنية في المغرب.',
      fr: 'Groupe de construction coté spécialisé dans la réalisation clé en main d’hôtels 5 étoiles, tours résidentielles et complexes urbains au Maroc.',
    },
  },
  {
    id: 'bc-cgi',
    name: 'CGI (Compagnie Générale Immobilière — CDG Group)',
    country: 'Morocco',
    cityAddress: 'Espace Oudayas, Avenue Mehdi Ben Barka, Hay Riad, Rabat 10100',
    website: 'https://www.cgi.ma',
    email: 'contact@cgi.ma',
    phone: '+212 537 23 94 00',
    field: 'Real Estate',
    description: {
      en: 'Flagship Moroccan real estate developer backed by CDG Group, acquiring strategic land banks and delivering residential subdivisions, marinas, and tourism resorts.',
      ar: 'المطور العقاري الرائد التابع لمجموعة صندوق الإيداع والتدبير، يقتني الأراضي الاستراتيجية ويطور التجزئات السكنية والمركبات السياحية.',
      fr: 'Promoteur immobilier de référence du Groupe CDG, acquérant des réserves foncières stratégiques pour lotissements résidentiels et stations touristiques.',
    },
  },
  {
    id: 'bc-emaar',
    name: 'Emaar Properties',
    country: 'United Arab Emirates',
    cityAddress: 'Downtown Dubai, Sheikh Mohammed bin Rashid Blvd, Dubai, UAE',
    website: 'https://www.emaar.com',
    email: 'customercare@emaar.ae',
    phone: '+971 4 366 1688',
    field: 'Real Estate',
    description: {
      en: 'Global master real estate and hospitality developer known for integrated residential subdivisions, luxury hotels, and coastal resorts across MENA and Morocco.',
      ar: 'مطور عقاري وفندقي عالمي متخصص في المدن والتجزئات السكنية المتكاملة والفنادق الفاخرة والمنتجعات الساحلية في الشرق الأوسط والمغرب.',
      fr: 'Promoteur immobilier et hôtelier mondial développant quartiers résidentiels intégrés, hôtels de luxe et resorts côtiers dans la région MENA.',
    },
  },
  {
    id: 'bc-qatari-diar',
    name: 'Qatari Diar Real Estate Investment Company',
    country: 'Qatar',
    cityAddress: 'Lusail City, Qatari Diar HQ, Doha, Qatar',
    website: 'https://www.qataridiar.com',
    email: 'info@qataridiar.com',
    phone: '+974 4497 4444',
    field: 'Investment',
    description: {
      en: 'Sovereign real estate investment arm of Qatar Investment Authority investing heavily in flagship hospitality resorts and large-scale residential developments in Morocco and Europe.',
      ar: 'الذراع الاستثمارية العقارية السيادية لجهاز قطر للاستثمار، تستثمر في المنتجعات الفندقية الكبرى والمشاريع السكنية في المغرب وأوروبا.',
      fr: 'Branche immobilière souveraine de Qatar Investment Authority investissant dans les grands complexes hôteliers et résidentiels au Maroc et en Europe.',
    },
  },
  {
    id: 'bc-accor',
    name: 'Accor Development (Middle East, Africa & Turkey)',
    country: 'France / UAE',
    cityAddress: '82 Rue Henri Farman, 92130 Issy-les-Moulineaux, Paris, France',
    website: 'https://group.accor.com',
    email: 'development.mea@accor.com',
    phone: '+33 1 45 38 86 00',
    field: 'Investment',
    description: {
      en: 'Global hospitality group actively partnering with land owners and hotel investors in Tangier, Rabat, and Casablanca to develop Fairmont, Sofitel, Novotel, and ibis hotel properties.',
      ar: 'مجموعة ضيافة عالمية تتعاون مع ملاك الأراضي والمستثمرين في طنجة والرباط والدار البيضاء لتطوير فنادق فيرمونت وسوفيتيل ونوفوتيل.',
      fr: 'Groupe hôtelier mondial accompagnant propriétaires fonciers et investisseurs à Tanger, Rabat et Casablanca pour implanter Fairmont, Sofitel et Novotel.',
    },
  },
];

// Part 2: Sample Land For Sale - From Owners (Tangier / Rabat / Casablanca)
const INITIAL_OWNER_LANDS: OwnerLandOffer[] = [
  {
    id: 'own-tng-1',
    ownerName: 'Hassan Benjelloun',
    city: 'tangier',
    address: 'Route de Malabata, Km 4, Tangier Bay Frontage',
    landSizeM2: '18,500',
    landType: 'hotel',
    priceWanted: '$14,800,000',
    documents: 'titled',
    photos: ['/src/assets/images/city_tangier_land_1795732128987.jpg'],
    ownerPhone: '+212 661 42 88 10',
    ownerEmail: 'h.benjelloun.land@gmail.com',
    description:
      'Direct sea-view corner plot zoned for 5-star hotel or serviced tourist residences along Malabata Corniche. Clean single-owner Titre Foncier with paved road access and municipal utilities on site.',
    createdAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 'own-rab-1',
    ownerName: 'Famille El Alaoui',
    city: 'rabat',
    address: 'Route des Zaërs, Souissi, Rabat',
    landSizeM2: '32,000',
    landType: 'residential',
    priceWanted: '$21,500,000',
    documents: 'titled',
    photos: ['/src/assets/images/sector_realestate_morocco_1795731115948.jpg'],
    ownerPhone: '+212 663 19 54 22',
    ownerEmail: 'alaoui.heritage.rabat@gmail.com',
    description:
      'Flat, enclosed residential subdivision parcel in Souissi Rabat cleared for gated luxury villas and low-rise residential residences. Ready for immediate notarial transfer.',
    createdAt: '2026-11-24T15:30:00Z',
  },
  {
    id: 'own-cas-1',
    ownerName: 'Société Foncière Anfa Atlantique',
    city: 'casablanca',
    address: 'Route d’Azemmour, Dar Bouazza, Casablanca',
    landSizeM2: '45,000',
    landType: 'residential',
    priceWanted: '$27,000,000',
    documents: 'titled',
    photos: ['/src/assets/images/sector_construction_morocco_1795731115628.jpg'],
    ownerPhone: '+212 661 88 04 75',
    ownerEmail: 'direction@anfa-foncier.ma',
    description:
      '4.5-hectare urban residential subdivision land in Dar Bouazza with preliminary R+4 apartment & villa masterplan approved. Ideal for Gulf or European housing developer.',
    createdAt: '2026-11-23T11:20:00Z',
  },
];

const INITIAL_OFFERS: InvestmentOffer[] = [
  {
    id: 'off-tng-1',
    title: {
      en: 'Malabata Corniche Sea-View Residential Subdivision Land (2.4 Hectares)',
      ar: 'أرض تجزئة سكنية مطلة على البحر بكورنيش مالاباطا — طنجة (2.4 هكتار)',
      fr: 'Terrain Lotissement Résidentiel Corniche Malabata — Tanger (2,4 Ha)',
    },
    city: 'tangier',
    landType: 'residential',
    landSize: '24,000 m² (2.4 Hectares)',
    capitalRequired: '$18M',
    targetReturn: '17.5% IRR · Titled Freehold',
    dealType: {
      en: 'Outright Land Sale or 50/50 Development JV',
      ar: 'بيع مباشر للأرض أو شراكة تطوير 50/50',
      fr: 'Cession foncière ou JV promotion 50/50',
    },
    summary: {
      en: 'Fully titled urban residential subdivision parcel in Malabata, Tangier, zoned R+5 for luxury seafront apartment complexes.',
      ar: 'أرض تجزئة سكنية محفظة بالكامل في مالاباطا طنجة مرخصة لبناء إقامات شقق فاخرة من 5 طوابق.',
      fr: 'Terrain résidentiel titré à Malabata Tanger, zonage R+5 autorisant un complexe d’appartements de standing vue mer.',
    },
    status: 'published',
    createdAt: '2026-11-22T10:00:00Z',
    updatedAt: '2026-11-26T08:00:00Z',
  },
  {
    id: 'off-rab-1',
    title: {
      en: 'Bouregreg Valley 5-Star Hotel Land Parcel (2.8 Hectares)',
      ar: 'أرض فندقية 5 نجوم بوادي أبي رقراق — الرباط (2.8 هكتار)',
      fr: 'Terrain Hôtelier 5 Étoiles Vallée du Bouregreg — Rabat (2,8 Ha)',
    },
    city: 'rabat',
    landType: 'tourism',
    landSize: '28,000 m² (2.8 Hectares)',
    capitalRequired: '$26M',
    targetReturn: '17.0% Projected IRR',
    dealType: {
      en: 'Direct Purchase or Hotel JV',
      ar: 'شراء مباشر أو شراكة فندقية',
      fr: 'Acquisition directe ou JV hôtelière',
    },
    summary: {
      en: 'Titled waterfront hotel land parcel in Rabat Bouregreg Valley cleared for a 160-key international hotel and conference complex.',
      ar: 'وعاء عقاري فندقي محفظ على ضفاف أبي رقراق بالرباط مرخص لفندق دولي من 160 غرفة ومركز مؤتمرات.',
      fr: 'Terrain hôtelier titré en bord de Bouregreg à Rabat autorisé pour un hôtel international de 160 clés.',
    },
    status: 'published',
    createdAt: '2026-11-21T11:00:00Z',
    updatedAt: '2026-11-26T08:00:00Z',
  },
  {
    id: 'off-cas-1',
    title: {
      en: 'Dar Bouazza Residential Villa & Apartment Subdivision Land (3.5 Hectares)',
      ar: 'أرض تجزئة فيلات وشقق بدار بوعزة — الدار البيضاء (3.5 هكتار)',
      fr: 'Terrain Lotissement Villas & Appartements Dar Bouazza — Casablanca (3,5 Ha)',
    },
    city: 'casablanca',
    landType: 'residential',
    landSize: '35,000 m² (3.5 Hectares)',
    capitalRequired: '$24M',
    targetReturn: '16.4% Projected IRR',
    dealType: {
      en: 'Co-Development Equity (40–60%)',
      ar: 'تطوير عقاري مشترك (40–60%)',
      fr: 'Co-promotion immobilière (40–60%)',
    },
    summary: {
      en: 'Serviced residential subdivision land in Dar Bouazza, Casablanca, with approved footprint for 110 apartments and 28 villas.',
      ar: 'وعاء عقاري سكني مجهز في دار بوعزة بالدار البيضاء مع تصميم مبدئي لـ 110 شقة و28 فيلا عصرية.',
      fr: 'Terrain résidentiel viabilisé à Dar Bouazza Casablanca avec plan masse approuvé pour 110 appartements et 28 villas.',
    },
    status: 'published',
    createdAt: '2026-11-21T09:00:00Z',
    updatedAt: '2026-11-26T08:00:00Z',
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    investorId: 'inv-tng-res-1',
    city: 'tangier',
    landType: 'residential',
    region: 'gulf',
    title: {
      en: 'Tangier · Residential Subdivision Buyer: CRI Tanger ($12M–$35M)',
      ar: 'طنجة · مشتري تجزئة سكنية: CRI Tanger ($12M–$35M)',
      fr: 'Tanger · Acheteur Lotissement Résidentiel : CRI Tanger ($12M–$35M)',
    },
    body: {
      en: '15,000 – 45,000 m² sought in Malabata & Ghandouri for housing & villa developments.',
      ar: 'مطلوب 15,000 – 45,000 م² في مالاباطا والغندوري لمشاريع التجزئة السكنية.',
      fr: '15 000 – 45 000 m² recherchés à Malabata & Ghandouri pour projets résidentiels.',
    },
    createdAt: '2026-11-26T08:00:00Z',
    read: false,
  },
  {
    id: 'notif-2',
    investorId: 'inv-rab-tour-1',
    city: 'rabat',
    landType: 'tourism',
    region: 'gulf',
    title: {
      en: 'Rabat · Hotel Land Buyer: Qatari Diar ($30M–$90M)',
      ar: 'الرباط · مشتري أرض فندقية: الديار القطرية ($30M–$90M)',
      fr: 'Rabat · Acheteur Terrain Hôtelier : Qatari Diar ($30M–$90M)',
    },
    body: {
      en: '20,000 – 60,000 m² waterfront hotel land sought in Bouregreg Valley & Harhoura.',
      ar: 'مطلوب 20,000 – 60,000 م² لإقامة فنادق 5 نجوم في أبي رقراق والهرهورة.',
      fr: '20 000 – 60 000 m² recherchés au Bouregreg et Harhoura pour hôtels 5*.',
    },
    createdAt: '2026-11-26T08:00:00Z',
    read: false,
  },
];

const INITIAL_PORTAL_SOURCES: PortalSource[] = [
  {
    id: 'ps-tng',
    portalName: 'CRI Tanger',
    url: 'https://www.tangierinvest.com',
    city: 'tangier',
    landType: 'residential',
    headline: {
      en: 'Residential subdivision & hotel land buyer inquiries tracked in Tangier-Tetouan.',
      ar: 'متابعة طلبات شراء أراضي التجزئات السكنية والفنادق في طنجة.',
      fr: 'Demandes d’achat de terrains résidentiels et hôteliers suivies à Tanger.',
    },
    scannedAt: '2026-11-26T08:00:00Z',
  },
  {
    id: 'ps-rab',
    portalName: 'AMDIE Morocco Now',
    url: 'https://www.morocconow.com',
    city: 'rabat',
    landType: 'tourism',
    headline: {
      en: 'Rabat Bouregreg & Souissi hospitality and housing land purchase mandates.',
      ar: 'طلبات اقتناء أراضي الفنادق والسكن في أبي رقراق والسويسي بالرباط.',
      fr: 'Mandats d’acquisition foncière hôtelière et résidentielle à Rabat Bouregreg & Souissi.',
    },
    scannedAt: '2026-11-26T08:00:00Z',
  },
  {
    id: 'ps-cas',
    portalName: 'CRI Casablanca',
    url: 'https://www.casainvest.ma',
    city: 'casablanca',
    landType: 'residential',
    headline: {
      en: 'Casablanca residential subdivision land & hotel development buyer pipeline.',
      ar: 'طلبات شراء أراضي التجزئات السكنية والفنادق في الدار البيضاء.',
      fr: 'Pipeline d’acheteurs pour lotissements résidentiels et hôtels à Casablanca.',
    },
    scannedAt: '2026-11-26T08:00:00Z',
  },
];

const INITIAL_MEETINGS: MeetingRequest[] = [];

export function sortByCityOrder(investors: InvestorRequest[]): InvestorRequest[] {
  return [...investors].sort(
    (a, b) => (CITY_SORT_ORDER[a.city] ?? 99) - (CITY_SORT_ORDER[b.city] ?? 99)
  );
}

function createInitialState(): PersistedStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    investors: sortByCityOrder(INITIAL_INVESTORS),
    offers: INITIAL_OFFERS,
    meetings: INITIAL_MEETINGS,
    notifications: INITIAL_NOTIFICATIONS,
    portalSources: INITIAL_PORTAL_SOURCES,
    bigCompanies: INITIAL_BIG_COMPANIES,
    ownerLands: INITIAL_OWNER_LANDS,
    lastScanAt: '2026-11-26T08:00:00Z',
  };
}

export function loadStore(): AppStateResponse {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial = createInitialState();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as PersistedStore;

    // Migrate cleanly to Schema v4 while preserving any custom user offers/meetings
    if (!parsed.schemaVersion || parsed.schemaVersion < CURRENT_SCHEMA_VERSION) {
      const initial = createInitialState();
      const merged: PersistedStore = {
        ...initial,
        offers: parsed.offers?.length ? parsed.offers : initial.offers,
        meetings: parsed.meetings?.length ? parsed.meetings : initial.meetings,
        ownerLands: parsed.ownerLands?.length ? parsed.ownerLands : initial.ownerLands,
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(merged, null, 2), 'utf-8');
      return merged;
    }

    parsed.investors = sortByCityOrder(parsed.investors);
    parsed.bigCompanies = parsed.bigCompanies?.length ? parsed.bigCompanies : INITIAL_BIG_COMPANIES;
    parsed.ownerLands = parsed.ownerLands ?? INITIAL_OWNER_LANDS;
    return parsed;
  } catch (err) {
    console.error('Failed to load store, falling back to initial state:', err);
    return createInitialState();
  }
}

export function saveStore(state: AppStateResponse): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const toSave: PersistedStore = {
    ...state,
    investors: sortByCityOrder(state.investors),
    schemaVersion: CURRENT_SCHEMA_VERSION,
  };
  fs.writeFileSync(STORE_PATH, JSON.stringify(toSave, null, 2), 'utf-8');
}
