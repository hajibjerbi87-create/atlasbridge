import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import type { CityId, InvestorRequest, LandType, Language, RegionId } from '../types';
import { CITIES, LAND_TYPES, sortInvestorsByCity } from '../sectors';
import { TRANSLATIONS } from '../i18n';
import { InvestorCard } from './InvestorCard';

interface InvestorRequestsViewProps {
  language: Language;
  investors: InvestorRequest[];
  onRequestMeeting: (investor: InvestorRequest) => void;
  onOpenCity: (cityId: CityId) => void;
  onMarkReviewed: (investorId: string) => void;
  highlightedInvestorId?: string | null;
}

export const InvestorRequestsView: React.FC<InvestorRequestsViewProps> = ({
  language,
  investors,
  onRequestMeeting,
  onOpenCity,
  onMarkReviewed,
  highlightedInvestorId,
}) => {
  const t = TRANSLATIONS[language];
  const [cityFilter, setCityFilter] = useState<CityId | 'all'>('all');
  const [landTypeFilter, setLandTypeFilter] = useState<LandType | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const availableCountries = useMemo(() => {
    const base =
      regionFilter === 'all' ? investors : investors.filter((i) => i.region === regionFilter);
    return Array.from(new Set(base.map((i) => i.country))).sort();
  }, [investors, regionFilter]);

  // Filter and strictly sort by City: 1. Tangier -> 2. Casablanca -> 3. Agadir -> 4. Marrakech
  const filteredInvestors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = investors.filter((inv) => {
      if (cityFilter !== 'all' && inv.city !== cityFilter) return false;
      if (landTypeFilter !== 'all' && inv.landType !== landTypeFilter) return false;
      if (regionFilter !== 'all' && inv.region !== regionFilter) return false;
      if (countryFilter !== 'all' && inv.country !== countryFilter) return false;
      if (q) {
        const haystack = [
          inv.investorName,
          inv.organization,
          inv.country,
          inv.city,
          inv.landType,
          inv.landSizeWanted,
          inv.email,
          inv.description[language],
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return sortInvestorsByCity(filtered);
  }, [investors, cityFilter, landTypeFilter, regionFilter, countryFilter, searchQuery, language]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {t.investorRequestsTitle}
        </h1>
        <p className="text-sm text-slate-600">{t.investorRequestsSubtitle}</p>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* City Segmented Filter (Tangier -> Casablanca -> Agadir -> Marrakech) */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setCityFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cityFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.filterAllCities}
            </button>
            {CITIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCityFilter(c.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  cityFilter === c.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.cities[c.id].name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full ps-9 pe-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0F5132]"
            />
          </div>
        </div>

        {/* Land Type, Region & Country Filters */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <select
            value={landTypeFilter}
            onChange={(e) => setLandTypeFilter(e.target.value as LandType | 'all')}
            aria-label={t.filterAllLandTypes}
            className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          >
            <option value="all">{t.filterAllLandTypes}</option>
            {LAND_TYPES.map((lt) => (
              <option key={lt} value={lt}>
                {t.landTypes[lt]}
              </option>
            ))}
          </select>

          <select
            value={regionFilter}
            onChange={(e) => {
              setRegionFilter(e.target.value as RegionId | 'all');
              setCountryFilter('all');
            }}
            aria-label={t.filterAllRegions}
            className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          >
            <option value="all">{t.filterAllRegions}</option>
            {(['gulf', 'europe', 'america'] as RegionId[]).map((reg) => (
              <option key={reg} value={reg}>
                {t.regions[reg]}
              </option>
            ))}
          </select>

          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            aria-label={t.filterAllCountries}
            className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
          >
            <option value="all">{t.filterAllCountries}</option>
            {availableCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>

          {(cityFilter !== 'all' ||
            landTypeFilter !== 'all' ||
            regionFilter !== 'all' ||
            countryFilter !== 'all' ||
            searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setCityFilter('all');
                setLandTypeFilter('all');
                setRegionFilter('all');
                setCountryFilter('all');
                setSearchQuery('');
              }}
              className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {t.resetFilters}
            </button>
          )}

          <span className="ms-auto font-mono text-xs text-slate-500 tabular-nums">
            {filteredInvestors.length} / {investors.length}
          </span>
        </div>
      </div>

      {/* Investor List (strictly sorted Tangier -> Casablanca -> Agadir -> Marrakech) */}
      <div className="space-y-4">
        {filteredInvestors.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-sm text-slate-600">{t.noInvestorsMatch}</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter('all');
                setLandTypeFilter('all');
                setRegionFilter('all');
                setCountryFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          filteredInvestors.map((inv) => (
            <InvestorCard
              key={inv.id}
              investor={inv}
              language={language}
              onRequestMeeting={onRequestMeeting}
              onOpenCity={onOpenCity}
              onMarkReviewed={onMarkReviewed}
              highlighted={inv.id === highlightedInvestorId}
            />
          ))
        )}
      </div>
    </div>
  );
};
