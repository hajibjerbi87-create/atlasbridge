export interface OfficialSource {
  name: string;
  domain: string;
  url: string;
}

// Primary and ONLY approved search sources for Morocco Residential & Tourism Land investors
export const OFFICIAL_SOURCES: OfficialSource[] = [
  { name: 'LinkedIn', domain: 'linkedin.com', url: 'https://www.linkedin.com' },
  { name: 'Crunchbase', domain: 'crunchbase.com', url: 'https://www.crunchbase.com' },
  { name: 'AngelList', domain: 'angellist.com', url: 'https://www.angellist.com' },
  { name: 'MAGNiTT', domain: 'magnitt.com', url: 'https://magnitt.com' },
  { name: 'Seedrs', domain: 'seedrs.com', url: 'https://www.seedrs.com' },
  { name: 'InvestEU', domain: 'investeu.europa.eu', url: 'https://investeu.europa.eu' },
  { name: 'Wefunder', domain: 'wefunder.com', url: 'https://wefunder.com' },
  { name: 'Republic', domain: 'republic.com', url: 'https://republic.com' },
  { name: 'CrowdStreet', domain: 'crowdstreet.com', url: 'https://www.crowdstreet.com' },
  { name: 'AMDIE', domain: 'morocconow.com', url: 'https://www.morocconow.com' },
  { name: 'CRI Tanger', domain: 'tangierinvest.com', url: 'https://www.tangierinvest.com' },
  { name: 'CRI Casablanca', domain: 'casainvest.ma', url: 'https://www.casainvest.ma' },
  // Real Estate & Tourism Land investment platforms
  { name: 'Housers', domain: 'housers.com', url: 'https://www.housers.com' },
  { name: 'Exporo', domain: 'exporo.com', url: 'https://www.exporo.com' },
  { name: 'Fundrise', domain: 'fundrise.com', url: 'https://fundrise.com' },
  { name: 'E2E Capital', domain: 'e2ecapital.com', url: 'https://www.e2ecapital.com' },
  { name: 'SMIT Morocco', domain: 'smit.gov.ma', url: 'https://smit.gov.ma' },
  { name: 'Future Hospitality Summit', domain: 'futurehospitality.com', url: 'https://www.futurehospitality.com' },
  { name: 'Morocco World News', domain: 'moroccoworldnews.com', url: 'https://www.moroccoworldnews.com' },
{ name: 'Hotel Management', domain: 'hotelmanagement.net', url: 'https://www.hotelmanagement.net' },
{ name: 'Hospitality Net', domain: 'hospitalitynet.org', url: 'https://www.hospitalitynet.org' },
];

export const ALLOWED_COUNTRIES_BY_REGION = {
  gulf: ['Saudi Arabia', 'United Arab Emirates', 'UAE', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
  europe: ['France', 'Spain', 'Germany', 'United Kingdom', 'UK', 'Netherlands', 'Belgium'],
  america: ['United States', 'USA', 'Canada'],
} as const;

export function matchOfficialSource(url?: string, title?: string): OfficialSource | undefined {
  const lowerUrl = (url || '').toLowerCase();
  const lowerTitle = (title || '').toLowerCase();

  if (lowerUrl && !lowerUrl.includes('vertexaisearch.cloud.google.com')) {
    try {
      const host = new URL(lowerUrl).hostname.replace(/^www\./, '');
      const byHost = OFFICIAL_SOURCES.find(
        (s) => host === s.domain || host.endsWith(`.${s.domain}`)
      );
      if (byHost) return byHost;
    } catch {
      // ignore invalid URL
    }
  }

  return OFFICIAL_SOURCES.find(
    (s) =>
      lowerTitle.includes(s.domain) ||
      lowerTitle.includes(s.name.toLowerCase()) ||
      lowerUrl.includes(s.domain)
  );
}
