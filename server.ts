import 'dotenv/config';
import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { loadStore, saveStore, sortByCityOrder } from './server/store';
import { OFFICIAL_SOURCES, matchOfficialSource } from './server/sources';
import type {
  CityId,
  InvestmentOffer,
  InvestorRequest,
  LandType,
  Language,
  MeetingRequest,
  NotificationItem,
  OwnerLandOffer,
  PortalSource,
  RegionId,
} from './src/types';

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CITY_NAMES: Record<CityId, string> = {
  tangier: 'Tangier',
  rabat: 'Rabat',
  casablanca: 'Casablanca',
  agadir: 'Agadir',
  marrakech: 'Marrakech',
};

const LAND_TYPE_LABELS: Record<LandType, string> = {
  residential: 'Residential Subdivision / Housing Development Land',
  tourism: 'Hotel Land / Tourism Resort Land',
};

const REGION_COUNTRIES: Record<RegionId, string> = {
  gulf: 'Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, or Oman',
  europe: 'France, Spain, Germany, UK, Netherlands, or Belgium',
  america: 'USA or Canada',
};

function parseAgentCommand(command?: string): {
  city?: CityId;
  landType?: LandType;
  region?: RegionId;
} {
  if (!command) return {};
  const q = command.toLowerCase();

  let city: CityId | undefined;
  if (q.includes('tangier') || q.includes('tanger') || q.includes('طنجة')) city = 'tangier';
  else if (q.includes('rabat') || q.includes('الرباط')) city = 'rabat';
  else if (q.includes('casablanca') || q.includes('casa') || q.includes('الدار البيضاء')) city = 'casablanca';
  else if (q.includes('agadir') || q.includes('أكادير')) city = 'agadir';
  else if (q.includes('marrakech') || q.includes('marrakesh') || q.includes('مراكش')) city = 'marrakech';

  let landType: LandType | undefined;
  if (
    q.includes('hotel') ||
    q.includes('tourism') ||
    q.includes('tourist') ||
    q.includes('resort') ||
    q.includes('hôtel') ||
    q.includes('tourisme') ||
    q.includes('فندق') ||
    q.includes('سياح')
  ) {
    landType = 'tourism';
  } else if (
    q.includes('subdivision') ||
    q.includes('residential') ||
    q.includes('housing') ||
    q.includes('apartment') ||
    q.includes('villa') ||
    q.includes('lotissement') ||
    q.includes('résidentiel') ||
    q.includes('تجزئ') ||
    q.includes('سكن')
  ) {
    landType = 'residential';
  }

  let region: RegionId | undefined;
  if (
    q.includes('gulf') ||
    q.includes('saudi') ||
    q.includes('uae') ||
    q.includes('dubai') ||
    q.includes('qatar') ||
    q.includes('kuwait') ||
    q.includes('bahrain') ||
    q.includes('oman') ||
    q.includes('خليج')
  ) {
    region = 'gulf';
  } else if (
    q.includes('europe') ||
    q.includes('france') ||
    q.includes('spain') ||
    q.includes('germany') ||
    q.includes('uk') ||
    q.includes('netherlands') ||
    q.includes('belgium') ||
    q.includes('أوروب')
  ) {
    region = 'europe';
  } else if (
    q.includes('america') ||
    q.includes('usa') ||
    q.includes('canada') ||
    q.includes('أمريك')
  ) {
    region = 'america';
  }

  return { city, landType, region };
}

/**
 * Searches ONLY approved sources for real buyers/companies actively looking to BUY
 * Hotel Land or Residential Subdivision Land in Tangier, Rabat, or Casablanca (or requested city).
 */
async function executeLandInvestorScan(
  targetCity: CityId,
  targetLandType: LandType,
  targetRegion: RegionId
): Promise<{
  investor: InvestorRequest;
  portalSource: PortalSource;
  notification: NotificationItem;
  groundingSources: { title: string; uri: string; officialName: string }[];
  lastScanAt: string;
}> {
  const ai = getGeminiClient();
  const siteOperators = OFFICIAL_SOURCES.map((s) => `site:${s.domain}`).join(' OR ');
  const sourceNamesList = OFFICIAL_SOURCES.map((s) => `${s.name} (${s.domain})`).join(', ');

  const cityName = CITY_NAMES[targetCity];
  const landLabel = LAND_TYPE_LABELS[targetLandType];
  const regionLabel = REGION_COUNTRIES[targetRegion];

  const searchPrompt = `Search ONLY inside these approved sources:
${sourceNamesList}
Domain filter: (${siteOperators})

MISSION:
Find a REAL, verifiable buyer, real estate developer, hotel operator, or investment company from ${regionLabel} actively looking to BUY LAND in ${cityName}, Morocco for ${landLabel}.

STRICT RULES:
- Search ONLY for ${cityName}, Morocco.
- Search ONLY for purchase offers / buyers seeking ${targetLandType === 'residential' ? 'Residential Subdivision / Housing Development Land' : 'Hotel Land'}.
- Search ONLY in the approved sources listed above.
- Do NOT invent or fabricate any buyer name, company name, email, phone number, or LinkedIn URL.
- Report ONLY details found directly in the search results: Buyer Full Name / Company Name, Country, Land Size Wanted, Budget, Email (if publicly listed, otherwise "Not Found"), Phone Number (if publicly listed, otherwise "Not Found"), LinkedIn Profile URL, Detailed Description of what they want to buy, and exact Source Link.`;

  const searchResponse = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: searchPrompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const verifiedChunks: { title: string; uri: string; officialName: string }[] = [];

  for (const chunk of groundingChunks) {
    const web = (chunk as any)?.web;
    if (!web?.uri) continue;
    const matched = matchOfficialSource(web.uri, web.title);
    if (matched) {
      const cleanUri = web.uri.includes('vertexaisearch.cloud.google.com')
        ? matched.url
        : web.uri;
      verifiedChunks.push({
        title: web.title || matched.name,
        uri: cleanUri,
        officialName: matched.name,
      });
    }
  }

  if (verifiedChunks.length === 0) {
    throw new Error(
      `No verified buyers were found in the approved sources for ${cityName} (${targetLandType}) from ${regionLabel}.`
    );
  }

  const searchContext = searchResponse.text || '';
  const primaryChunk = verifiedChunks[0];

  const structuredResponse = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: `Extract ONE real, verified land buyer / hotel developer / residential subdivision buyer from the grounded search text below.

GROUNDED SEARCH RESULTS:
${searchContext}

VERIFIED SOURCE:
Website Name: ${primaryChunk.officialName}
Source Link: ${primaryChunk.uri}

TARGET CITY: ${cityName}
LAND TYPE WANTED: ${targetLandType === 'residential' ? 'Residential Subdivision Land' : 'Hotel Land'}

CRITICAL EXTRACTION RULES:
1. Do NOT invent any person name, company name, email, phone, or LinkedIn URL.
2. If an individual full name is not explicitly present in the text, use the verified Company Name.
3. If Email is NOT explicitly found in the text, output "Not Found".
4. If Phone Number is NOT explicitly found in the text, output "Not Found".
5. Provide the verified LinkedIn URL if found, otherwise "Not Found".
6. Provide accurate descriptions in English (en), Arabic (ar), and French (fr) detailing what they want to buy in ${cityName}.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          foundVerifiedBuyer: { type: Type.BOOLEAN },
          investorName: { type: Type.STRING },
          organization: { type: Type.STRING },
          role: { type: Type.STRING },
          country: { type: Type.STRING },
          countryCode: { type: Type.STRING },
          landSizeWanted: { type: Type.STRING },
          amountWanted: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          linkedin: { type: Type.STRING },
          descriptionEn: { type: Type.STRING },
          descriptionAr: { type: Type.STRING },
          descriptionFr: { type: Type.STRING },
          dealStructureEn: { type: Type.STRING },
          dealStructureAr: { type: Type.STRING },
          dealStructureFr: { type: Type.STRING },
          portalHeadlineEn: { type: Type.STRING },
          portalHeadlineAr: { type: Type.STRING },
          portalHeadlineFr: { type: Type.STRING },
        },
        required: [
          'foundVerifiedBuyer',
          'investorName',
          'organization',
          'role',
          'country',
          'countryCode',
          'landSizeWanted',
          'amountWanted',
          'email',
          'phone',
          'linkedin',
          'descriptionEn',
          'descriptionAr',
          'descriptionFr',
          'dealStructureEn',
          'dealStructureAr',
          'dealStructureFr',
          'portalHeadlineEn',
          'portalHeadlineAr',
          'portalHeadlineFr',
        ],
      },
    },
  });

  const parsed = JSON.parse((structuredResponse.text ?? '{}').trim());
  if (!parsed.foundVerifiedBuyer || !parsed.organization) {
    throw new Error(`No verifiable land buyer entity was extracted for ${cityName}.`);
  }

  const now = new Date().toISOString();

  const normalizeMissing = (val?: string) => {
    if (!val) return 'Not Found';
    const trimmed = val.trim();
    if (
      !trimmed ||
      trimmed.toLowerCase().includes('not publicly') ||
      trimmed.toLowerCase() === 'n/a' ||
      trimmed.toLowerCase() === 'none'
    ) {
      return 'Not Found';
    }
    return trimmed;
  };

  const newInvestor: InvestorRequest = {
    id: `inv-buyer-${Date.now()}`,
    investorName: parsed.investorName || parsed.organization,
    organization: parsed.organization,
    role: parsed.role || 'Land Buyer / Developer',
    country: parsed.country,
    countryCode: (parsed.countryCode || 'AE').slice(0, 2).toUpperCase(),
    region: targetRegion,
    city: targetCity,
    landType: targetLandType,
    landSizeWanted: parsed.landSizeWanted || '10,000+ m²',
    amountWanted: parsed.amountWanted || 'Not disclosed',
    email: normalizeMissing(parsed.email),
    phone: normalizeMissing(parsed.phone),
    linkedin: normalizeMissing(parsed.linkedin),
    description: {
      en: parsed.descriptionEn,
      ar: parsed.descriptionAr,
      fr: parsed.descriptionFr,
    },
    dealStructure: {
      en: parsed.dealStructureEn,
      ar: parsed.dealStructureAr,
      fr: parsed.dealStructureFr,
    },
    sourcePortal: primaryChunk.officialName,
    sourceUrl: primaryChunk.uri,
    discoveredAt: now,
    status: 'new',
  };

  const newPortalSource: PortalSource = {
    id: `ps-scan-${Date.now()}`,
    portalName: primaryChunk.officialName,
    url: primaryChunk.uri,
    city: targetCity,
    landType: targetLandType,
    headline: {
      en: parsed.portalHeadlineEn,
      ar: parsed.portalHeadlineAr,
      fr: parsed.portalHeadlineFr,
    },
    scannedAt: now,
  };

  const newNotification: NotificationItem = {
    id: `notif-scan-${Date.now()}`,
    investorId: newInvestor.id,
    city: newInvestor.city,
    landType: newInvestor.landType,
    region: newInvestor.region,
    title: {
      en: `${cityName} · ${targetLandType === 'residential' ? 'Residential Subdivision' : 'Hotel Land'}: ${newInvestor.organization}`,
      ar: `${cityName} · ${targetLandType === 'residential' ? 'تجزئة سكنية' : 'أرض فندقية'}: ${newInvestor.organization}`,
      fr: `${cityName} · ${targetLandType === 'residential' ? 'Lotissement Résidentiel' : 'Terrain Hôtelier'} : ${newInvestor.organization}`,
    },
    body: {
      en: `${newInvestor.country} · ${newInvestor.landSizeWanted} · ${newInvestor.amountWanted} · Source: ${primaryChunk.officialName}`,
      ar: `${newInvestor.country} · ${newInvestor.landSizeWanted} · ${newInvestor.amountWanted} · المصدر: ${primaryChunk.officialName}`,
      fr: `${newInvestor.country} · ${newInvestor.landSizeWanted} · ${newInvestor.amountWanted} · Source : ${primaryChunk.officialName}`,
    },
    createdAt: now,
    read: false,
  };

  const state = loadStore();
  const alreadyExists = state.investors.some(
    (inv) =>
      inv.organization.toLowerCase() === newInvestor.organization.toLowerCase() &&
      inv.city === newInvestor.city &&
      inv.landType === newInvestor.landType
  );
  if (!alreadyExists) {
    state.investors.unshift(newInvestor);
  }
  state.investors = sortByCityOrder(state.investors);
  state.portalSources.unshift(newPortalSource);
  state.notifications.unshift(newNotification);
  state.lastScanAt = now;
  saveStore(state);

  return {
    investor: newInvestor,
    portalSource: newPortalSource,
    notification: newNotification,
    groundingSources: verifiedChunks.slice(0, 3),
    lastScanAt: now,
  };
}

app.get('/api/state', (_req, res) => {
  const state = loadStore();
  state.investors = sortByCityOrder(state.investors);
  res.json(state);
});

// Create Owner Land For Sale offer
app.post('/api/owner-lands', (req, res) => {
  const state = loadStore();
  const body = req.body as Partial<OwnerLandOffer>;
  if (!body.ownerName || !body.address || !body.landSizeM2 || !body.priceWanted) {
    res.status(400).json({ error: 'Owner name, address, land size, and price wanted are required.' });
    return;
  }

  const newLand: OwnerLandOffer = {
    id: `own-${Date.now()}`,
    ownerName: body.ownerName.trim(),
    city: body.city === 'rabat' || body.city === 'casablanca' ? body.city : 'tangier',
    address: body.address.trim(),
    landSizeM2: body.landSizeM2.trim(),
    landType: body.landType === 'hotel' ? 'hotel' : 'residential',
    priceWanted: body.priceWanted.trim(),
    documents: body.documents === 'not_titled' ? 'not_titled' : 'titled',
    photos: Array.isArray(body.photos) ? body.photos : [],
    ownerPhone: (body.ownerPhone || 'Not Found').trim(),
    ownerEmail: (body.ownerEmail || 'Not Found').trim(),
    description: (body.description || '').trim(),
    createdAt: new Date().toISOString(),
  };

  state.ownerLands.unshift(newLand);
  saveStore(state);
  res.status(201).json(newLand);
});

app.delete('/api/owner-lands/:id', (req, res) => {
  const state = loadStore();
  state.ownerLands = state.ownerLands.filter((l) => l.id !== req.params.id);
  saveStore(state);
  res.json({ deleted: true, id: req.params.id });
});

app.post('/api/offers', (req, res) => {
  const state = loadStore();
  const body = req.body as Partial<InvestmentOffer>;
  if (!body.title?.en && !body.title?.ar && !body.title?.fr) {
    res.status(400).json({ error: 'Offer title is required.' });
    return;
  }
  const fallbackTitle = body.title?.en || body.title?.fr || body.title?.ar || 'Land Offer';
  const fallbackSummary = body.summary?.en || body.summary?.fr || body.summary?.ar || '';
  const fallbackDealType = body.dealType?.en || body.dealType?.fr || body.dealType?.ar || 'Direct Land Sale / JV';

  const now = new Date().toISOString();
  const newOffer: InvestmentOffer = {
    id: `off-${Date.now()}`,
    title: {
      en: body.title?.en || fallbackTitle,
      ar: body.title?.ar || fallbackTitle,
      fr: body.title?.fr || fallbackTitle,
    },
    city: body.city || 'tangier',
    landType: body.landType || 'residential',
    landSize: body.landSize || '20,000 m²',
    capitalRequired: body.capitalRequired || '$15M',
    targetReturn: body.targetReturn || '16% IRR',
    dealType: {
      en: body.dealType?.en || fallbackDealType,
      ar: body.dealType?.ar || fallbackDealType,
      fr: body.dealType?.fr || fallbackDealType,
    },
    summary: {
      en: body.summary?.en || fallbackSummary,
      ar: body.summary?.ar || fallbackSummary,
      fr: body.summary?.fr || fallbackSummary,
    },
    status: body.status === 'published' ? 'published' : 'draft',
    createdAt: now,
    updatedAt: now,
  };

  state.offers.unshift(newOffer);
  saveStore(state);
  res.status(201).json(newOffer);
});

app.put('/api/offers/:id', (req, res) => {
  const state = loadStore();
  const { id } = req.params;
  const idx = state.offers.findIndex((o) => o.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Offer not found.' });
    return;
  }

  const existing = state.offers[idx];
  const body = req.body as Partial<InvestmentOffer>;

  const updated: InvestmentOffer = {
    ...existing,
    city: body.city ?? existing.city,
    landType: body.landType ?? existing.landType,
    landSize: body.landSize ?? existing.landSize,
    capitalRequired: body.capitalRequired ?? existing.capitalRequired,
    targetReturn: body.targetReturn ?? existing.targetReturn,
    status: body.status ?? existing.status,
    title: body.title ? { ...existing.title, ...body.title } : existing.title,
    dealType: body.dealType ? { ...existing.dealType, ...body.dealType } : existing.dealType,
    summary: body.summary ? { ...existing.summary, ...body.summary } : existing.summary,
    updatedAt: new Date().toISOString(),
  };

  state.offers[idx] = updated;
  saveStore(state);
  res.json(updated);
});

app.delete('/api/offers/:id', (req, res) => {
  const state = loadStore();
  const { id } = req.params;
  state.offers = state.offers.filter((o) => o.id !== id);
  saveStore(state);
  res.json({ deleted: true, id });
});

app.post('/api/meetings', (req, res) => {
  const state = loadStore();
  const { investorId, offerId, offerTitle, preferredDate, format, message } = req.body as {
    investorId: string;
    offerId?: string;
    offerTitle?: string;
    preferredDate: string;
    format: MeetingRequest['format'];
    message: string;
  };

  const investor = state.investors.find((inv) => inv.id === investorId);
  if (!investor) {
    res.status(404).json({ error: 'Investor not found.' });
    return;
  }

  investor.status = 'meeting_requested';

  const meeting: MeetingRequest = {
    id: `mtg-${Date.now()}`,
    investorId: investor.id,
    investorName: investor.investorName,
    organization: investor.organization,
    city: investor.city,
    landType: investor.landType,
    offerId,
    offerTitle,
    preferredDate: preferredDate || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
    format: format || 'video',
    message: message || '',
    createdAt: new Date().toISOString(),
    status: 'sent',
  };

  state.meetings.unshift(meeting);

  const notif: NotificationItem = {
    id: `notif-${Date.now()}`,
    investorId: investor.id,
    city: investor.city,
    landType: investor.landType,
    region: investor.region,
    title: {
      en: `Negotiation Meeting Requested: ${investor.organization}`,
      ar: `تم إرسال طلب اجتماع تفاوضي: ${investor.organization}`,
      fr: `Demande de réunion envoyée : ${investor.organization}`,
    },
    body: {
      en: `Proposal sent to ${investor.investorName} for ${CITY_NAMES[investor.city]} (${meeting.preferredDate}).`,
      ar: `تم إرسال العرض إلى ${investor.investorName} لمدينة ${CITY_NAMES[investor.city]} (${meeting.preferredDate}).`,
      fr: `Proposition envoyée à ${investor.investorName} pour ${CITY_NAMES[investor.city]} (${meeting.preferredDate}).`,
    },
    createdAt: new Date().toISOString(),
    read: false,
  };

  state.notifications.unshift(notif);
  saveStore(state);

  res.status(201).json({ meeting, investor, notification: notif });
});

app.post('/api/notifications/read', (req, res) => {
  const state = loadStore();
  const { id, all } = req.body as { id?: string; all?: boolean };
  if (all) {
    state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
  } else if (id) {
    state.notifications = state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
  }
  saveStore(state);
  res.json({ notifications: state.notifications });
});

app.post('/api/investors/:id/review', (req, res) => {
  const state = loadStore();
  const inv = state.investors.find((i) => i.id === req.params.id);
  if (!inv) {
    res.status(404).json({ error: 'Investor not found.' });
    return;
  }
  if (inv.status === 'new') {
    inv.status = 'reviewed';
    saveStore(state);
  }
  res.json(inv);
});

app.post('/api/agent/scan', async (req, res) => {
  try {
    const { command, city, landType, region } = (req.body || {}) as {
      command?: string;
      city?: CityId | 'all';
      landType?: LandType | 'all';
      region?: RegionId | 'all';
    };

    const parsed = parseAgentCommand(command);

    const targetCity: CityId =
      parsed.city || (city && city !== 'all' ? city : 'tangier');
    const targetLandType: LandType =
      parsed.landType || (landType && landType !== 'all' ? landType : 'tourism');
    const targetRegion: RegionId =
      parsed.region || (region && region !== 'all' ? region : 'gulf');

    const result = await executeLandInvestorScan(targetCity, targetLandType, targetRegion);
    res.json({ ...result, targetCity, targetLandType, targetRegion });
  } catch (error: any) {
    console.error('Agent scan error:', error);
    const status = error?.status || 500;
    res.status(status).json({
      error: error?.message || 'Failed to run land buyer search.',
    });
  }
});

app.post('/api/agent/draft-pitch', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const { investorId, offerId, ownerLandId, language } = req.body as {
      investorId: string;
      offerId?: string;
      ownerLandId?: string;
      language: Language;
    };

    const state = loadStore();
    const investor = state.investors.find((i) => i.id === investorId);
    if (!investor) {
      res.status(404).json({ error: 'Investor not found.' });
      return;
    }

    const offer = offerId ? state.offers.find((o) => o.id === offerId) : undefined;
    const ownerLand = ownerLandId
      ? state.ownerLands.find((l) => l.id === ownerLandId)
      : undefined;
    const langName = language === 'ar' ? 'Arabic' : language === 'fr' ? 'French' : 'English';

    const prompt = `Write a concise, executive-grade land purchase proposal & negotiation meeting email (max 140 words) in ${langName}.
Recipient: ${investor.investorName}, ${investor.role} at ${investor.organization} (${investor.country}).
Target City in Morocco: ${CITY_NAMES[investor.city]}.
Land Type Wanted: ${LAND_TYPE_LABELS[investor.landType]} (${investor.landSizeWanted}).
Budget: ${investor.amountWanted}.
Their Mandate: ${investor.description.en}
${
  ownerLand
    ? `Owner Land For Sale Being Presented: ${ownerLand.landSizeM2} m² ${ownerLand.landType} land at ${ownerLand.address}, ${CITY_NAMES[ownerLand.city]}. Documents: ${ownerLand.documents === 'titled' ? 'Titled (Titre Foncier)' : 'Not Titled'}. Price: ${ownerLand.priceWanted}. Details: ${ownerLand.description}`
    : offer
    ? `Land Offer Being Presented: "${offer.title.en}" in ${CITY_NAMES[offer.city]}, Morocco. Land Size: ${offer.landSize}, Price/Capital: ${offer.capitalRequired}, Deal Structure: ${offer.dealType.en}. Summary: ${offer.summary.en}`
    : `We have titled ${investor.landType} land parcels available for sale in ${CITY_NAMES[investor.city]} matching your development criteria.`
}
Do not include subject line brackets or placeholders like [Your Name]. Keep tone authoritative, direct, and ready to send.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
    });

    res.json({ draft: (response.text || '').trim() });
  } catch (error: any) {
    console.error('Draft pitch error:', error);
    res.status(error?.status || 500).json({
      error: error?.message || 'Failed to draft negotiation message.',
    });
  }
});

// Daily 08:00 AM Buyer Search focused on Tangier, Rabat, Casablanca (Hotel Land & Residential Subdivision Land)
let lastScheduledRunDay = '';

function startDailyEightAmScheduler() {
  const priorityCities: CityId[] = ['tangier', 'rabat', 'casablanca'];
  const landTypesToCycle: LandType[] = ['tourism', 'residential'];
  const regionsToCycle: RegionId[] = ['gulf', 'europe', 'america'];

  setInterval(async () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const dayKey = now.toISOString().slice(0, 10);

    if (hours === 8 && minutes === 0 && lastScheduledRunDay !== dayKey) {
      lastScheduledRunDay = dayKey;
      const dayIndex = now.getDate();
      const city = priorityCities[dayIndex % priorityCities.length];
      const landType = landTypesToCycle[dayIndex % landTypesToCycle.length];
      const region = regionsToCycle[dayIndex % regionsToCycle.length];
      try {
        console.log(`[08:00 Daily Land Buyer Agent] Scanning ${city} / ${landType} / ${region}`);
        await executeLandInvestorScan(city, landType, region);
      } catch (err) {
        console.error('[08:00 Daily Land Buyer Agent] Scan failed:', err);
      }
    }
  }, 30_000);
}

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AtlasBridge Morocco server running on http://0.0.0.0:${PORT}`);
    startDailyEightAmScheduler();
  });
}

startServer();
