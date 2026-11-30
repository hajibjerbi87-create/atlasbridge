import type { CityId, LandType } from './types';

export interface CityMeta {
  id: CityId;
  order: number;
  imageUrl: string;
  zones: string[];
  portals: { name: string; url: string }[];
}

export const CITIES: CityMeta[] = [
  {
    id: 'tangier',
    order: 1,
    imageUrl: '/src/assets/images/city_tangier_land_1795732128987.jpg',
    zones: ['Malabata', 'Cap Spartel', 'Ghandouri', 'Tangier Bay Corniche'],
    portals: [
      { name: 'CRI Tanger', url: 'https://www.tangierinvest.com' },
      { name: 'AMDIE Morocco Now', url: 'https://www.morocconow.com' },
      { name: 'SMIT Morocco', url: 'https://smit.gov.ma' },
    ],
  },
  {
    id: 'rabat',
    order: 2,
    imageUrl: '/src/assets/images/sector_realestate_morocco_1795731115948.jpg',
    zones: ['Bouregreg Valley', 'Souissi', 'Hay Riad', 'Harhoura'],
    portals: [
      { name: 'AMDIE Morocco Now', url: 'https://www.morocconow.com' },
      { name: 'SMIT Morocco', url: 'https://smit.gov.ma' },
      { name: 'CRI Rabat-Salé-Kénitra', url: 'https://www.rabatinvest.ma' },
    ],
  },
  {
    id: 'casablanca',
    order: 3,
    imageUrl: '/src/assets/images/sector_construction_morocco_1795731115628.jpg',
    zones: ['Anfa', 'Ain Diab', 'Bouskoura', 'Dar Bouazza'],
    portals: [
      { name: 'CRI Casablanca', url: 'https://www.casainvest.ma' },
      { name: 'AMDIE Morocco Now', url: 'https://www.morocconow.com' },
      { name: 'Banque des Projets', url: 'https://smit.gov.ma' },
    ],
  },
  {
    id: 'agadir',
    order: 4,
    imageUrl: '/src/assets/images/sector_tourism_morocco_1795731116542.jpg',
    zones: ['Taghazout Bay', 'Founty', 'Sonaba', 'Aghroud'],
    portals: [
      { name: 'SMIT Morocco', url: 'https://smit.gov.ma' },
      { name: 'AMDIE Morocco Now', url: 'https://www.morocconow.com' },
      { name: 'Future Hospitality Summit', url: 'https://www.futurehospitality.com' },
    ],
  },
  {
    id: 'marrakech',
    order: 5,
    imageUrl: '/src/assets/images/city_marrakech_land_1795732128919.jpg',
    zones: ['Palmeraie', 'Route de l’Ourika', 'Agdal', 'Amelkis'],
    portals: [
      { name: 'SMIT Morocco', url: 'https://smit.gov.ma' },
      { name: 'AMDIE Morocco Now', url: 'https://www.morocconow.com' },
      { name: 'Future Hospitality Summit', url: 'https://www.futurehospitality.com' },
    ],
  },
];

export const CITY_ORDER: Record<CityId, number> = {
  tangier: 1,
  rabat: 2,
  casablanca: 3,
  agadir: 4,
  marrakech: 5,
};

export const CITY_MAP: Record<CityId, CityMeta> = CITIES.reduce(
  (acc, city) => {
    acc[city.id] = city;
    return acc;
  },
  {} as Record<CityId, CityMeta>
);

export const LAND_TYPES: LandType[] = ['residential', 'tourism'];

export function sortInvestorsByCity<T extends { city: CityId }>(list: T[]): T[] {
  return [...list].sort((a, b) => (CITY_ORDER[a.city] ?? 99) - (CITY_ORDER[b.city] ?? 99));
}
