export type Language = 'en' | 'ar' | 'fr';

export type CityId = 'tangier' | 'rabat' | 'casablanca' | 'agadir' | 'marrakech';

export type LandType = 'residential' | 'tourism';

export type RegionId = 'gulf' | 'europe' | 'america';

export type CompanyField = 'Investment' | 'Consulting' | 'Construction' | 'Real Estate';

export interface LocalizedText {
  en: string;
  ar: string;
  fr: string;
}

export interface InvestorRequest {
  id: string;
  investorName: string;
  organization: string;
  role: string;
  country: string;
  countryCode: string;
  region: RegionId;
  city: CityId;
  landType: LandType;
  landSizeWanted: string;
  amountWanted: string;
  email: string;
  phone: string;
  linkedin: string;
  description: LocalizedText;
  dealStructure: LocalizedText;
  sourcePortal: string;
  sourceUrl: string;
  discoveredAt: string;
  status: 'new' | 'reviewed' | 'meeting_requested';
}

export interface InvestmentOffer {
  id: string;
  title: LocalizedText;
  city: CityId;
  landType: LandType;
  landSize: string;
  capitalRequired: string;
  targetReturn: string;
  dealType: LocalizedText;
  summary: LocalizedText;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export interface MeetingRequest {
  id: string;
  investorId: string;
  investorName: string;
  organization: string;
  city: CityId;
  landType: LandType;
  offerId?: string;
  offerTitle?: string;
  preferredDate: string;
  format:
    | 'video'
    | 'tangier'
    | 'rabat'
    | 'casablanca'
    | 'agadir'
    | 'marrakech'
    | 'dubai'
    | 'riyadh'
    | 'paris'
    | 'london'
    | 'new_york';
  message: string;
  createdAt: string;
  status: 'sent' | 'confirmed';
}

export interface NotificationItem {
  id: string;
  investorId: string;
  city: CityId;
  landType: LandType;
  region: RegionId;
  title: LocalizedText;
  body: LocalizedText;
  createdAt: string;
  read: boolean;
}

export interface PortalSource {
  id: string;
  portalName: string;
  url: string;
  city: CityId;
  landType: LandType;
  headline: LocalizedText;
  scannedAt: string;
}

export interface BigCompany {
  id: string;
  name: string;
  country: string;
  cityAddress: string;
  website: string;
  email: string;
  phone: string;
  field: CompanyField;
  description: LocalizedText;
}

export interface OwnerLandOffer {
  id: string;
  ownerName: string;
  city: 'tangier' | 'rabat' | 'casablanca';
  address: string;
  landSizeM2: string;
  landType: 'hotel' | 'residential';
  priceWanted: string;
  documents: 'titled' | 'not_titled';
  photos: string[];
  ownerPhone: string;
  ownerEmail: string;
  description: string;
  createdAt: string;
}

export interface AppStateResponse {
  investors: InvestorRequest[];
  offers: InvestmentOffer[];
  meetings: MeetingRequest[];
  notifications: NotificationItem[];
  portalSources: PortalSource[];
  bigCompanies: BigCompany[];
  ownerLands: OwnerLandOffer[];
  lastScanAt: string;
}
