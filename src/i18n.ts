import type { CityId, LandType, Language, RegionId } from './types';

export interface Translations {
  brandName: string;
  navOverview: string;
  navInvestors: string;
  navOffers: string;
  navBigCompanies: string;
  navMeetings: string;
  navCitiesGroup: string;
  runDailyScan: string;
  scanningAgent: string;
  notifications: string;
  markAllRead: string;
  noNotifications: string;
  unreadLeads: string;
  overviewTitle: string;
  overviewSubtitle: string;
  commandBarPlaceholder: string;
  commandRunBtn: string;
  commandQuickLabel: string;
  kpiInvestors: string;
  kpiCapitalPipeline: string;
  kpiPublishedOffers: string;
  kpiMeetings: string;
  citiesHeading: string;
  citiesSubheading: string;
  openCityWindow: string;
  independentWindowLabel: string;
  backToOverview: string;
  activeInvestorsCount: string;
  activeOffersCount: string;
  keyZones: string;
  moroccoPortalsHeading: string;
  moroccoPortalsSubheading: string;
  visitPortal: string;
  lastScanned: string;
  investorRequestsTitle: string;
  investorRequestsSubtitle: string;
  filterAllRegions: string;
  filterAllCountries: string;
  filterAllCities: string;
  filterAllLandTypes: string;
  searchPlaceholder: string;
  cityLabel: string;
  landTypeLabel: string;
  landSizeWantedLabel: string;
  amountWanted: string;
  emailLabel: string;
  phoneLabel: string;
  linkedinLabel: string;
  notFound: string;
  mandateDetails: string;
  dealStructureLabel: string;
  sourceLabel: string;
  requestMeeting: string;
  meetingRequested: string;
  copyContact: string;
  statusNew: string;
  statusReviewed: string;
  statusMeetingRequested: string;
  myOffersTitle: string;
  myOffersSubtitle: string;
  addOfferBtn: string;
  editOfferBtn: string;
  deleteOfferBtn: string;
  publishOfferBtn: string;
  unpublishOfferBtn: string;
  statusPublished: string;
  statusDraft: string;
  offerFormCreateTitle: string;
  offerFormEditTitle: string;
  offerTitleLabel: string;
  offerCityLabel: string;
  offerLandTypeLabel: string;
  offerLandSizeLabel: string;
  offerCapitalLabel: string;
  offerReturnLabel: string;
  offerDealTypeLabel: string;
  offerSummaryLabel: string;
  saveDraft: string;
  saveAndPublish: string;
  cancel: string;
  meetingModalTitle: string;
  meetingModalSubtitle: string;
  selectOfferLabel: string;
  noOfferAttached: string;
  meetingDateLabel: string;
  meetingFormatLabel: string;
  meetingMessageLabel: string;
  draftWithAgent: string;
  draftingMessage: string;
  sendMeetingRequest: string;
  sending: string;
  meetingsTitle: string;
  meetingsSubtitle: string;
  noMeetingsYet: string;
  noInvestorsMatch: string;
  noOffersYet: string;
  scanSuccessBanner: string;
  scanErrorBanner: string;
  dismiss: string;
  resetFilters: string;
  pitchToInvestors: string;
  cityInvestorsTab: string;
  cityOffersTab: string;
  cityPortalsTab: string;
  // Big Companies & Land Offers Window
  bigCompaniesTitle: string;
  bigCompaniesSubtitle: string;
  part1Title: string;
  part1Subtitle: string;
  part2Title: string;
  part2Subtitle: string;
  allFieldsFilter: string;
  companySearchPlaceholder: string;
  websiteLabel: string;
  addressLabel: string;
  addOwnerLandBtn: string;
  ownerNameLabel: string;
  landAddressLabel: string;
  landSizeM2Label: string;
  priceWantedLabel: string;
  landDocumentsLabel: string;
  docTitled: string;
  docNotTitled: string;
  ownerPhotosLabel: string;
  uploadPhotosHint: string;
  ownerPhoneLabel: string;
  ownerEmailLabel: string;
  ownerDescLabel: string;
  saveOwnerLandBtn: string;
  contactOwnerBtn: string;
  matchBuyerBtn: string;
  contactOwnerModalTitle: string;
  matchedBuyersTitle: string;
  noMatchedBuyers: string;
  ownerLandTypeHotel: string;
  ownerLandTypeResidential: string;
  cities: Record<CityId, { name: string; shortDesc: string }>;
  landTypes: Record<LandType, string>;
  regions: Record<RegionId, string>;
  formats: {
    video: string;
    tangier: string;
    rabat: string;
    casablanca: string;
    agadir: string;
    marrakech: string;
    dubai: string;
    riyadh: string;
    paris: string;
    london: string;
    new_york: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'AtlasBridge Morocco',
    navOverview: 'Overview',
    navInvestors: 'Buyer Requests',
    navOffers: 'My Offers',
    navBigCompanies: 'Big Companies & Land Offers',
    navMeetings: 'Meetings',
    navCitiesGroup: 'City Windows',
    runDailyScan: 'Search Now',
    scanningAgent: 'Searching Buyers...',
    notifications: 'Lead Alerts',
    markAllRead: 'Mark all read',
    noNotifications: 'No incoming land buyer alerts yet.',
    unreadLeads: 'unread',
    overviewTitle: 'Morocco Hotel & Residential Subdivision Land Buyer Agent',
    overviewSubtitle:
      'Daily search for verified companies and investors actively looking to BUY land for Hotels or Residential Subdivisions in Tangier, Rabat, and Casablanca.',
    commandBarPlaceholder:
      'Type a command: e.g. "Search Rabat Hotel Land" or "Find buyers for Residential subdivision in Tangier"...',
    commandRunBtn: 'Run Agent Command',
    commandQuickLabel: 'Quick commands',
    kpiInvestors: 'Verified Land Buyers',
    kpiCapitalPipeline: 'Land Acquisition Capital',
    kpiPublishedOffers: 'Published Offers',
    kpiMeetings: 'Negotiation Meetings',
    citiesHeading: 'City Windows (Tangier · Rabat · Casablanca · Agadir · Marrakech)',
    citiesSubheading:
      'Open any city window independently to review active land buyers, local portals, and your land offers.',
    openCityWindow: 'Open City Window',
    independentWindowLabel: 'Dedicated City Window',
    backToOverview: 'All Cities',
    activeInvestorsCount: 'land buyers',
    activeOffersCount: 'land offers',
    keyZones: 'Target Zones',
    moroccoPortalsHeading: 'Verified Official Sources Scanned',
    moroccoPortalsSubheading: 'Restricted strictly to approved global, regional, Moroccan, and real estate platforms.',
    visitPortal: 'Open Source',
    lastScanned: 'Last search',
    investorRequestsTitle: 'Land Purchase Offers & Buyers',
    investorRequestsSubtitle:
      'Buyers actively looking to purchase Hotel Land or Residential Subdivision Land, sorted by city.',
    filterAllRegions: 'All Regions',
    filterAllCountries: 'All Countries',
    filterAllCities: 'All Cities',
    filterAllLandTypes: 'Hotel & Residential Subdivision',
    searchPlaceholder: 'Search buyer, company, country, or build plan...',
    cityLabel: 'City Wanted',
    landTypeLabel: 'Land Type',
    landSizeWantedLabel: 'Land Size Wanted',
    amountWanted: 'Budget',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    linkedinLabel: 'LinkedIn Profile',
    notFound: 'Not Found',
    mandateDetails: 'Detailed Description of What They Want To Buy',
    dealStructureLabel: 'Deal Structure',
    sourceLabel: 'Source',
    requestMeeting: 'Request Meeting',
    meetingRequested: 'Meeting Requested',
    copyContact: 'Copy',
    statusNew: 'New Buyer',
    statusReviewed: 'Reviewed',
    statusMeetingRequested: 'Meeting Sent',
    myOffersTitle: 'My Land Offers',
    myOffersSubtitle: 'Add, edit, and publish your Hotel or Residential Subdivision land parcels.',
    addOfferBtn: 'Add Land Offer',
    editOfferBtn: 'Edit',
    deleteOfferBtn: 'Delete',
    publishOfferBtn: 'Publish',
    unpublishOfferBtn: 'Move to Draft',
    statusPublished: 'Published',
    statusDraft: 'Draft',
    offerFormCreateTitle: 'New Land Offer',
    offerFormEditTitle: 'Edit Land Offer',
    offerTitleLabel: 'Land Offer Title',
    offerCityLabel: 'Moroccan City',
    offerLandTypeLabel: 'Land Type',
    offerLandSizeLabel: 'Land Size (m² or Hectares)',
    offerCapitalLabel: 'Price / Capital Sought',
    offerReturnLabel: 'Target Return / Zoning',
    offerDealTypeLabel: 'Deal Structure',
    offerSummaryLabel: 'Detailed Land & Project Description',
    saveDraft: 'Save as Draft',
    saveAndPublish: 'Publish Offer',
    cancel: 'Cancel',
    meetingModalTitle: 'Propose Land Negotiation Meeting',
    meetingModalSubtitle: 'Present your land parcel directly to the buyer and schedule a negotiation meeting.',
    selectOfferLabel: 'Attach Land Offer',
    noOfferAttached: 'General land introduction (no specific parcel attached)',
    meetingDateLabel: 'Preferred Date',
    meetingFormatLabel: 'Meeting Location / Channel',
    meetingMessageLabel: 'Negotiation & Proposal Message',
    draftWithAgent: 'Draft Tailored Pitch',
    draftingMessage: 'Drafting...',
    sendMeetingRequest: 'Send Meeting Request',
    sending: 'Sending...',
    meetingsTitle: 'Negotiation Meetings',
    meetingsSubtitle: 'Track outgoing land negotiation proposals sent to Gulf, European, and American buyers.',
    noMeetingsYet: 'No meeting requests sent yet. Select a land buyer and click "Request Meeting".',
    noInvestorsMatch: 'No land buyers match your active filters.',
    noOffersYet: 'No land offers added yet.',
    scanSuccessBanner: 'Verified land buyer added from official sources:',
    scanErrorBanner: 'Agent search notice:',
    dismiss: 'Dismiss',
    resetFilters: 'Reset Filters',
    pitchToInvestors: 'Match Buyers',
    cityInvestorsTab: 'Land Buyers',
    cityOffersTab: 'City Land Offers',
    cityPortalsTab: 'Official Sources',
    bigCompaniesTitle: 'Big Companies & Land Offers',
    bigCompaniesSubtitle:
      'Directory of major Investment, Consulting, Real Estate, and Construction firms alongside direct Land For Sale offers from property owners.',
    part1Title: 'Part 1 — Big Companies Directory',
    part1Subtitle: 'Verified major firms in Investment, Consulting, Real Estate, and Construction with direct corporate contact details.',
    part2Title: 'Part 2 — Land For Sale - From Owners',
    part2Subtitle: 'Direct land parcels listed by property owners in Tangier, Rabat, and Casablanca ready to match with buyers.',
    allFieldsFilter: 'All Fields',
    companySearchPlaceholder: 'Search company name, country, or city...',
    websiteLabel: 'Website',
    addressLabel: 'City / Address',
    addOwnerLandBtn: 'Add Owner Land',
    ownerNameLabel: 'Owner Name',
    landAddressLabel: 'Land Location / Address',
    landSizeM2Label: 'Land Size (m²)',
    priceWantedLabel: 'Price Wanted',
    landDocumentsLabel: 'Land Documents',
    docTitled: 'Titled (Titre Foncier)',
    docNotTitled: 'Not Titled',
    ownerPhotosLabel: 'Land Photos',
    uploadPhotosHint: 'Select one or more photos from your device',
    ownerPhoneLabel: 'Owner Phone',
    ownerEmailLabel: 'Owner Email',
    ownerDescLabel: 'Land Description',
    saveOwnerLandBtn: 'Save Land Listing',
    contactOwnerBtn: 'Contact Owner',
    matchBuyerBtn: 'Match With Buyer',
    contactOwnerModalTitle: 'Owner Contact Details',
    matchedBuyersTitle: 'Matched Land Buyers',
    noMatchedBuyers: 'No buyers currently listed for this city and land type. Run an Agent search to find buyers.',
    ownerLandTypeHotel: 'Hotel Land',
    ownerLandTypeResidential: 'Residential Subdivision Land',
    cities: {
      tangier: {
        name: 'Tangier',
        shortDesc: 'Hotel land along Tangier Bay and residential subdivision parcels in Malabata & Cap Spartel.',
      },
      rabat: {
        name: 'Rabat',
        shortDesc: 'Waterfront hotel plots in Bouregreg Valley and residential subdivision land in Souissi & Hay Riad.',
      },
      casablanca: {
        name: 'Casablanca',
        shortDesc: 'Residential housing development tracts in Anfa, Bouskoura & Dar Bouazza plus business hotel sites.',
      },
      agadir: {
        name: 'Agadir',
        shortDesc: 'Atlantic beachfront hotel resort sites in Taghazout Bay & Founty.',
      },
      marrakech: {
        name: 'Marrakech',
        shortDesc: 'Palmeraie hotel resort plots and residential villa development estates.',
      },
    },
    landTypes: {
      residential: 'Residential Subdivision Land',
      tourism: 'Hotel Land',
    },
    regions: {
      gulf: 'Gulf Countries',
      europe: 'Europe',
      america: 'America',
    },
    formats: {
      video: 'Executive Video Briefing',
      tangier: 'In-Person · Tangier',
      rabat: 'In-Person · Rabat',
      casablanca: 'In-Person · Casablanca',
      agadir: 'In-Person · Agadir',
      marrakech: 'In-Person · Marrakech',
      dubai: 'In-Person · Dubai DIFC',
      riyadh: 'In-Person · Riyadh KAFD',
      paris: 'In-Person · Paris La Défense',
      london: 'In-Person · London Mayfair',
      new_york: 'In-Person · New York Midtown',
    },
  },
  ar: {
    brandName: 'أطلس بريدج المغرب',
    navOverview: 'نظرة عامة',
    navInvestors: 'طلبات شراء الأراضي',
    navOffers: 'عروضي الاستثمارية',
    navBigCompanies: 'الشركات الكبرى وعروض الأراضي',
    navMeetings: 'الاجتماعات',
    navCitiesGroup: 'نوافذ المدن',
    runDailyScan: 'ابحث الآن',
    scanningAgent: 'جاري البحث عن مشترين...',
    notifications: 'تنبيهات الفرص',
    markAllRead: 'تحديد الكل كمقروء',
    noNotifications: 'لا توجد تنبيهات جديدة لمشتري الأراضي.',
    unreadLeads: 'غير مقروء',
    overviewTitle: 'وكيل رصد طلبات شراء أراضي الفنادق والتجزئات السكنية بالمغرب',
    overviewSubtitle:
      'بحث يومي عن الشركات والمستثمرين الراغبين في شراء أراضٍ لإقامة فنادق أو تجزئات سكنية في طنجة والرباط والدار البيضاء.',
    commandBarPlaceholder:
      'اكتب أمراً للوكيل: مثل "Search Rabat Hotel Land" أو "Find buyers for Residential subdivision in Tangier"...',
    commandRunBtn: 'تنفيذ أمر الوكيل',
    commandQuickLabel: 'أوامر سريعة',
    kpiInvestors: 'مشترون موثقون للأراضي',
    kpiCapitalPipeline: 'نطاق ميزانيات الشراء',
    kpiPublishedOffers: 'العروض المنشورة',
    kpiMeetings: 'اجتماعات التفاوض',
    citiesHeading: 'نوافذ المدن (طنجة · الرباط · الدار البيضاء · أكادير · مراكش)',
    citiesSubheading:
      'افتح نافذة كل مدينة بشكل مستقل لاستعراض مشتري الأراضي والمصادر الرسمية وعروضك.',
    openCityWindow: 'فتح نافذة المدينة',
    independentWindowLabel: 'نافذة مدينة مستقلة',
    backToOverview: 'جميع المدن',
    activeInvestorsCount: 'مشتري أراضٍ',
    activeOffersCount: 'عروض أراضٍ',
    keyZones: 'المناطق المستهدفة',
    moroccoPortalsHeading: 'المصادر الرسمية الموثوقة',
    moroccoPortalsSubheading: 'بحث حصري في المنصات العالمية والإقليمية والمغربية المعتمدة.',
    visitPortal: 'زيارة المصدر',
    lastScanned: 'آخر بحث',
    investorRequestsTitle: 'طلبات شراء الأراضي',
    investorRequestsSubtitle:
      'مشترون يبحثون عن أراضٍ للفنادق أو التجزئات السكنية، مرتبون حسب المدينة.',
    filterAllRegions: 'جميع المناطق',
    filterAllCountries: 'جميع الدول',
    filterAllCities: 'جميع المدن',
    filterAllLandTypes: 'فنادق وتجزئات سكنية',
    searchPlaceholder: 'ابحث باسم المشتري أو الشركة أو الدولة...',
    cityLabel: 'المدينة المطلوبة',
    landTypeLabel: 'نوع الأرض',
    landSizeWantedLabel: 'المساحة المطلوبة',
    amountWanted: 'الميزانية',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'رقم الهاتف',
    linkedinLabel: 'حساب لينكدإن',
    notFound: 'Not Found',
    mandateDetails: 'وصف تفصيلي لما يريدون شراءه',
    dealStructureLabel: 'صيغة الصفقة',
    sourceLabel: 'المصدر',
    requestMeeting: 'طلب اجتماع',
    meetingRequested: 'تم طلب الاجتماع',
    copyContact: 'نسخ',
    statusNew: 'مشتري جديد',
    statusReviewed: 'تمت المراجعة',
    statusMeetingRequested: 'طلب اجتماع مرسل',
    myOffersTitle: 'عروضي الاستثمارية',
    myOffersSubtitle: 'أضف وعدّل وانشر عروض أراضي الفنادق والتجزئات السكنية.',
    addOfferBtn: 'إضافة عرض أرض',
    editOfferBtn: 'تعديل',
    deleteOfferBtn: 'حذف',
    publishOfferBtn: 'نشر العرض',
    unpublishOfferBtn: 'تحويل لمسودة',
    statusPublished: 'منشور',
    statusDraft: 'مسودة',
    offerFormCreateTitle: 'إضافة عرض أرض جديد',
    offerFormEditTitle: 'تعديل عرض الأرض',
    offerTitleLabel: 'عنوان العرض',
    offerCityLabel: 'المدينة المغربية',
    offerLandTypeLabel: 'نوع الأرض',
    offerLandSizeLabel: 'المساحة (م² أو هكتار)',
    offerCapitalLabel: 'السعر المطلوب',
    offerReturnLabel: 'العائد / التخصيص',
    offerDealTypeLabel: 'هيكلة الصفقة',
    offerSummaryLabel: 'وصف تفصيلي للأرض والمشروع',
    saveDraft: 'حفظ كمسودة',
    saveAndPublish: 'نشر العرض',
    cancel: 'إلغاء',
    meetingModalTitle: 'طلب اجتماع تفاوضي على أرض',
    meetingModalSubtitle: 'قدّم عرض الأرض مباشرة للمشتري وحدد موعداً للتفاوض.',
    selectOfferLabel: 'إرفاق عرض أرض',
    noOfferAttached: 'تقديم عام للأراضي المتوفرة',
    meetingDateLabel: 'التاريخ المفضل',
    meetingFormatLabel: 'مكان أو وسيلة الاجتماع',
    meetingMessageLabel: 'رسالة التفاوض والعرض',
    draftWithAgent: 'صياغة العرض بالوكيل',
    draftingMessage: 'جاري الصياغة...',
    sendMeetingRequest: 'إرسال طلب الاجتماع',
    sending: 'جاري الإرسال...',
    meetingsTitle: 'اجتماعات التفاوض',
    meetingsSubtitle: 'متابعة طلبات الاجتماعات المرسلة للمشترين في الخليج وأوروبا وأمريكا.',
    noMeetingsYet: 'لم يتم إرسال طلبات اجتماع بعد.',
    noInvestorsMatch: 'لا توجد طلبات شراء تطابق الفلاتر المحددة.',
    noOffersYet: 'لم تتم إضافة عروض بعد.',
    scanSuccessBanner: 'تم رصد مشتري أراضٍ موثوق من المصادر الرسمية:',
    scanErrorBanner: 'تنبيه بحث الوكيل:',
    dismiss: 'إغلاق',
    resetFilters: 'إعادة ضبط الفلاتر',
    pitchToInvestors: 'مطابقة المشترين',
    cityInvestorsTab: 'مشترو الأراضي',
    cityOffersTab: 'عروض المدينة',
    cityPortalsTab: 'المصادر الرسمية',
    bigCompaniesTitle: 'الشركات الكبرى وعروض الأراضي',
    bigCompaniesSubtitle:
      'دليل الشركات الكبرى في الاستثمار والاستشارات والعقار والبناء، إلى جانب عروض الأراضي للبيع مباشرة من الملاك.',
    part1Title: 'الجزء 1 — دليل الشركات الكبرى',
    part1Subtitle: 'شركات حقيقية كبرى في الاستثمار والاستشارات والعقار والبناء مع بيانات الاتصال المباشرة.',
    part2Title: 'الجزء 2 — أراضٍ للبيع من الملاك مباشرة',
    part2Subtitle: 'عروض أراضي الملاك في طنجة والرباط والدار البيضاء جاهزة للمطابقة مع المشترين.',
    allFieldsFilter: 'جميع المجالات',
    companySearchPlaceholder: 'ابحث باسم الشركة أو الدولة أو المدينة...',
    websiteLabel: 'الموقع الإلكتروني',
    addressLabel: 'المدينة / العنوان',
    addOwnerLandBtn: 'إضافة أرض من مالك',
    ownerNameLabel: 'اسم المالك',
    landAddressLabel: 'موقع / عنوان الأرض',
    landSizeM2Label: 'المساحة بالمتر المربع (م²)',
    priceWantedLabel: 'السعر المطلوب',
    landDocumentsLabel: 'وثائق الأرض',
    docTitled: 'محفظة (Titre Foncier)',
    docNotTitled: 'غير محفظة',
    ownerPhotosLabel: 'صور الأرض',
    uploadPhotosHint: 'اختر صورة أو أكثر من جهازك',
    ownerPhoneLabel: 'هاتف المالك',
    ownerEmailLabel: 'بريد المالك',
    ownerDescLabel: 'وصف الأرض',
    saveOwnerLandBtn: 'حفظ عرض الأرض',
    contactOwnerBtn: 'التواصل مع المالك',
    matchBuyerBtn: 'مطابقة مع مشتري',
    contactOwnerModalTitle: 'بيانات التواصل مع المالك',
    matchedBuyersTitle: 'المشترون المطابقون لهذه الأرض',
    noMatchedBuyers: 'لا يوجد مشترون مطابقون حالياً لهذه المدينة ونوع الأرض. شغّل بحث الوكيل للبحث عن مشترين.',
    ownerLandTypeHotel: 'أرض فندقية (Hotel)',
    ownerLandTypeResidential: 'أرض تجزئة سكنية (Residential)',
    cities: {
      tangier: {
        name: 'طنجة',
        shortDesc: 'أراضٍ للفنادق على خليج طنجة وأراضٍ للتجزئات السكنية في مالاباطا وكاب سبارطيل.',
      },
      rabat: {
        name: 'الرباط',
        shortDesc: 'أراضٍ فندقية على ضفاف أبي رقراق وأراضي تجزئات سكنية في السويسي وحي الرياض.',
      },
      casablanca: {
        name: 'الدار البيضاء',
        shortDesc: 'أراضي تجزئات ومشاريع سكنية في أنفا وبوسكورة ودار بوعزة وأراضٍ فندقية.',
      },
      agadir: {
        name: 'أكادير',
        shortDesc: 'أراضٍ فندقية شاطئية للمنتجعات في خليج تغازوت وفونتي.',
      },
      marrakech: {
        name: 'مراكش',
        shortDesc: 'أراضٍ فندقية في النخيل ومشاريع فيلات سكنية.',
      },
    },
    landTypes: {
      residential: 'أرض تجزئة سكنية',
      tourism: 'أرض فندقية',
    },
    regions: {
      gulf: 'دول الخليج',
      europe: 'أوروبا',
      america: 'أمريكا',
    },
    formats: {
      video: 'اجتماع مرئي تنفيذي',
      tangier: 'حضوري · طنجة',
      rabat: 'حضوري · الرباط',
      casablanca: 'حضوري · الدار البيضاء',
      agadir: 'حضوري · أكادير',
      marrakech: 'حضوري · مراكش',
      dubai: 'حضوري · دبي DIFC',
      riyadh: 'حضوري · الرياض KAFD',
      paris: 'حضوري · باريس',
      london: 'حضوري · لندن',
      new_york: 'حضوري · نيويورك',
    },
  },
  fr: {
    brandName: 'AtlasBridge Maroc',
    navOverview: 'Vue d’ensemble',
    navInvestors: 'Acheteurs Foncier',
    navOffers: 'Mes Offres',
    navBigCompanies: 'Grandes Entreprises & Terrains',
    navMeetings: 'Réunions',
    navCitiesGroup: 'Fenêtres Villes',
    runDailyScan: 'Rechercher',
    scanningAgent: 'Recherche d’acheteurs...',
    notifications: 'Alertes Prospects',
    markAllRead: 'Tout marquer lu',
    noNotifications: 'Aucune nouvelle alerte acheteur.',
    unreadLeads: 'non lu(s)',
    overviewTitle: 'Agent de Recherche d’Acheteurs de Terrains Hôtels & Lotissements',
    overviewSubtitle:
      'Recherche quotidienne d’entreprises et d’investisseurs souhaitant ACHETER des terrains pour Hôtels ou Lotissements Résidentiels à Tanger, Rabat et Casablanca.',
    commandBarPlaceholder:
      'Commande : ex. « Search Rabat Hotel Land » ou « Find buyers for Residential subdivision in Tangier »...',
    commandRunBtn: 'Exécuter Commande',
    commandQuickLabel: 'Commandes rapides',
    kpiInvestors: 'Acheteurs Vérifiés',
    kpiCapitalPipeline: 'Enveloppe d’Acquisition',
    kpiPublishedOffers: 'Offres Publiées',
    kpiMeetings: 'Réunions de Négociation',
    citiesHeading: 'Fenêtres Villes (Tanger · Rabat · Casablanca · Agadir · Marrakech)',
    citiesSubheading:
      'Ouvrez la fenêtre indépendante de chaque ville pour consulter les acheteurs fonciers et vos offres.',
    openCityWindow: 'Ouvrir la Fenêtre',
    independentWindowLabel: 'Fenêtre Ville Dédiée',
    backToOverview: 'Toutes les Villes',
    activeInvestorsCount: 'acheteurs fonciers',
    activeOffersCount: 'offres foncières',
    keyZones: 'Zones Cibles',
    moroccoPortalsHeading: 'Sources Officielles Analysées',
    moroccoPortalsSubheading: 'Recherche restreinte aux plateformes approuvées.',
    visitPortal: 'Ouvrir la Source',
    lastScanned: 'Dernière recherche',
    investorRequestsTitle: 'Acheteurs de Terrains',
    investorRequestsSubtitle:
      'Acheteurs actifs recherchant des terrains pour Hôtels ou Lotissements Résidentiels, triés par ville.',
    filterAllRegions: 'Toutes les Régions',
    filterAllCountries: 'Tous les Pays',
    filterAllCities: 'Toutes les Villes',
    filterAllLandTypes: 'Hôtels & Lotissements Résidentiels',
    searchPlaceholder: 'Rechercher acheteur, société, pays ou projet...',
    cityLabel: 'Ville Ciblée',
    landTypeLabel: 'Type de Terrain',
    landSizeWantedLabel: 'Superficie Recherchée',
    amountWanted: 'Budget',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    linkedinLabel: 'Profil LinkedIn',
    notFound: 'Not Found',
    mandateDetails: 'Description Détaillée du Besoin d’Achat',
    dealStructureLabel: 'Structure du Deal',
    sourceLabel: 'Source',
    requestMeeting: 'Demander une Réunion',
    meetingRequested: 'Réunion Demandée',
    copyContact: 'Copier',
    statusNew: 'Nouveau',
    statusReviewed: 'Consulté',
    statusMeetingRequested: 'Réunion Envoyée',
    myOffersTitle: 'Mes Offres Foncières',
    myOffersSubtitle: 'Ajoutez, modifiez et publiez vos terrains pour Hôtels ou Lotissements Résidentiels.',
    addOfferBtn: 'Ajouter un Terrain',
    editOfferBtn: 'Modifier',
    deleteOfferBtn: 'Supprimer',
    publishOfferBtn: 'Publier',
    unpublishOfferBtn: 'Brouillon',
    statusPublished: 'Publiée',
    statusDraft: 'Brouillon',
    offerFormCreateTitle: 'Nouvelle Offre Foncière',
    offerFormEditTitle: 'Modifier l’Offre Foncière',
    offerTitleLabel: 'Titre de l’Offre',
    offerCityLabel: 'Ville au Maroc',
    offerLandTypeLabel: 'Type de Terrain',
    offerLandSizeLabel: 'Superficie (m² ou Hectares)',
    offerCapitalLabel: 'Prix / Capital Recherché',
    offerReturnLabel: 'Rendement / Zonage',
    offerDealTypeLabel: 'Structure du Deal',
    offerSummaryLabel: 'Description Détaillée du Terrain',
    saveDraft: 'Enregistrer Brouillon',
    saveAndPublish: 'Publier l’Offre',
    cancel: 'Annuler',
    meetingModalTitle: 'Proposer une Réunion de Négociation',
    meetingModalSubtitle: 'Présentez votre terrain directement à l’acheteur et planifiez un entretien.',
    selectOfferLabel: 'Joindre une Offre Foncière',
    noOfferAttached: 'Présentation foncière générale',
    meetingDateLabel: 'Date Souhaitée',
    meetingFormatLabel: 'Lieu / Canal de Réunion',
    meetingMessageLabel: 'Message de Négociation',
    draftWithAgent: 'Rédiger avec l’Agent',
    draftingMessage: 'Rédaction...',
    sendMeetingRequest: 'Envoyer la Demande',
    sending: 'Envoi...',
    meetingsTitle: 'Réunions de Négociation',
    meetingsSubtitle: 'Suivi des propositions envoyées aux acheteurs du Golfe, d’Europe et d’Amérique.',
    noMeetingsYet: 'Aucune demande envoyée.',
    noInvestorsMatch: 'Aucun acheteur ne correspond aux filtres actifs.',
    noOffersYet: 'Aucune offre foncière ajoutée.',
    scanSuccessBanner: 'Acheteur foncier vérifié ajouté depuis les sources officielles :',
    scanErrorBanner: 'Avis de recherche de l’Agent :',
    dismiss: 'Fermer',
    resetFilters: 'Réinitialiser',
    pitchToInvestors: 'Voir Acheteurs',
    cityInvestorsTab: 'Acheteurs',
    cityOffersTab: 'Terrains de la Ville',
    cityPortalsTab: 'Sources Officielles',
    bigCompaniesTitle: 'Grandes Entreprises & Offres de Terrains',
    bigCompaniesSubtitle:
      'Répertoire des grandes sociétés d’Investissement, Conseil, Immobilier et Construction, accompagné des terrains à vendre directement par les propriétaires.',
    part1Title: 'Partie 1 — Répertoire des Grandes Entreprises',
    part1Subtitle: 'Entreprises réelles en Investissement, Conseil, Immobilier et Construction avec coordonnées directes.',
    part2Title: 'Partie 2 — Terrains à Vendre (Propriétaires)',
    part2Subtitle: 'Offres foncières directes des propriétaires à Tanger, Rabat et Casablanca prêtes à être présentées aux acheteurs.',
    allFieldsFilter: 'Tous les Domaines',
    companySearchPlaceholder: 'Rechercher une entreprise, pays ou ville...',
    websiteLabel: 'Site Web',
    addressLabel: 'Ville / Adresse',
    addOwnerLandBtn: 'Ajouter un Terrain Propriétaire',
    ownerNameLabel: 'Nom du Propriétaire',
    landAddressLabel: 'Localisation / Adresse du Terrain',
    landSizeM2Label: 'Superficie (m²)',
    priceWantedLabel: 'Prix Demandé',
    landDocumentsLabel: 'Statut Foncier',
    docTitled: 'Titré (Titre Foncier)',
    docNotTitled: 'Non Titré',
    ownerPhotosLabel: 'Photos du Terrain',
    uploadPhotosHint: 'Sélectionnez une ou plusieurs photos depuis votre appareil',
    ownerPhoneLabel: 'Téléphone Propriétaire',
    ownerEmailLabel: 'E-mail Propriétaire',
    ownerDescLabel: 'Description du Terrain',
    saveOwnerLandBtn: 'Enregistrer le Terrain',
    contactOwnerBtn: 'Contacter le Propriétaire',
    matchBuyerBtn: 'Associer à un Acheteur',
    contactOwnerModalTitle: 'Coordonnées du Propriétaire',
    matchedBuyersTitle: 'Acheteurs Correspondants',
    noMatchedBuyers: 'Aucun acheteur trouvé pour cette ville et ce type de terrain. Lancez une recherche Agent.',
    ownerLandTypeHotel: 'Terrain Hôtelier',
    ownerLandTypeResidential: 'Terrain Lotissement Résidentiel',
    cities: {
      tangier: {
        name: 'Tanger',
        shortDesc: 'Terrains hôteliers sur la baie de Tanger et lotissements résidentiels à Malabata & Cap Spartel.',
      },
      rabat: {
        name: 'Rabat',
        shortDesc: 'Terrains hôteliers dans la vallée du Bouregreg et lotissements résidentiels à Souissi & Hay Riad.',
      },
      casablanca: {
        name: 'Casablanca',
        shortDesc: 'Terrains de lotissements résidentiels à Anfa, Bouskoura & Dar Bouazza et sites hôteliers.',
      },
      agadir: {
        name: 'Agadir',
        shortDesc: 'Terrains balnéaires hôteliers à Taghazout Bay et Founty.',
      },
      marrakech: {
        name: 'Marrakech',
        shortDesc: 'Parcelles hôtelières à la Palmeraie et domaines résidentiels.',
      },
    },
    landTypes: {
      residential: 'Terrain Lotissement Résidentiel',
      tourism: 'Terrain Hôtelier',
    },
    regions: {
      gulf: 'Pays du Golfe',
      europe: 'Europe',
      america: 'Amérique',
    },
    formats: {
      video: 'Visioconférence Exécutive',
      tangier: 'Présentiel · Tanger',
      rabat: 'Présentiel · Rabat',
      casablanca: 'Présentiel · Casablanca',
      agadir: 'Présentiel · Agadir',
      marrakech: 'Présentiel · Marrakech',
      dubai: 'Présentiel · Dubaï DIFC',
      riyadh: 'Présentiel · Riyad KAFD',
      paris: 'Présentiel · Paris La Défense',
      london: 'Présentiel · Londres Mayfair',
      new_york: 'Présentiel · New York Midtown',
    },
  },
};

export function formatShortDate(iso: string, lang: Language): string {
  try {
    const locale = lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-US';
    return new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}
