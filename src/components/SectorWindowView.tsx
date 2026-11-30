import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Plus,
  RefreshCw,
  ExternalLink,
  Pencil,
  Trash2,
  Globe,
} from 'lucide-react';
import type {
  CityId,
  InvestmentOffer,
  InvestorRequest,
  LandType,
  Language,
  PortalSource,
  RegionId,
} from '../types';
import { CITIES, CITY_MAP } from '../sectors';
import { TRANSLATIONS, formatShortDate } from '../i18n';
import { InvestorCard } from './InvestorCard';

interface SectorWindowViewProps {
  cityId: CityId;
  language: Language;
  investors: InvestorRequest[];
  offers: InvestmentOffer[];
  portalSources: PortalSource[];
  onBackToOverview: () => void;
  onSwitchCity: (cityId: CityId) => void;
  onRequestMeeting: (investor: InvestorRequest) => void;
  onMarkReviewed: (investorId: string) => void;
  onAddOfferInCity: (cityId: CityId) => void;
  onEditOffer: (offer: InvestmentOffer) => void;
  onToggleOfferPublish: (offer: InvestmentOffer) => void;
  onDeleteOffer: (offerId: string) => void;
  onRunCityScan: (cityId: CityId, landType: LandType | 'all', region: RegionId | 'all') => void;
  isScanning: boolean;
  highlightedInvestorId?: string | null;
}

export const SectorWindowView: React.FC<SectorWindowViewProps> = ({
  cityId,
  language,
  investors,
  offers,
  portalSources,
  onBackToOverview,
  onSwitchCity,
  onRequestMeeting,
  onMarkReviewed,
  onAddOfferInCity,
  onEditOffer,
  onToggleOfferPublish,
  onDeleteOffer,
  onRunCityScan,
  isScanning,
  highlightedInvestorId,
}) => {
  const t = TRANSLATIONS[language];
  const meta = CITY_MAP[cityId];

  const [landTypeFilter, setLandTypeFilter] = useState<LandType | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'investors' | 'offers' | 'portals'>('investors');

  const cityInvestors = useMemo(
    () => investors.filter((inv) => inv.city === cityId),
    [investors, cityId]
  );

  const filteredInvestors = useMemo(() => {
    return cityInvestors.filter((inv) => {
      if (landTypeFilter !== 'all' && inv.landType !== landTypeFilter) return false;
      if (regionFilter !== 'all' && inv.region !== regionFilter) return false;
      return true;
    });
  }, [cityInvestors, landTypeFilter, regionFilter]);

  const cityOffers = useMemo(
    () => offers.filter((off) => off.city === cityId),
    [offers, cityId]
  );

  const cityPortals = useMemo(
    () => portalSources.filter((ps) => ps.city === cityId),
    [portalSources, cityId]
  );

  return (
    <div className="space-y-6">
      {/* Independent City Window Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <span className="text-xs text-slate-500 whitespace-nowrap">
            {t.independentWindowLabel}
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
          {CITIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSwitchCity(c.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                c.id === cityId
                  ? 'bg-[#0F5132] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {c.order}. {t.cities[c.id].name}
            </button>
          ))}
        </div>
      </div>

      {/* City Hero Banner */}
      <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
        <img
          src={meta.imageUrl}
          alt={t.cities[cityId].name}
          referrerPolicy="no-referrer"
          className="w-full h-56 sm:h-64 object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-200">
              <span>{t.keyZones}: </span>
              <span className="font-medium text-white">{meta.zones.join(' · ')}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onRunCityScan(cityId, landTypeFilter, regionFilter)}
                disabled={isScanning}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-900 hover:bg-slate-100 disabled:opacity-60 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
                <span>{isScanning ? t.scanningAgent : t.runDailyScan}</span>
              </button>
              <button
                type="button"
                onClick={() => onAddOfferInCity(cityId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3E26] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addOfferBtn}</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.cities[cityId].name}
            </h1>
            <p className="text-sm text-slate-200">{t.cities[cityId].shortDesc}</p>
          </div>
        </div>
      </div>

      {/* Workspace Tabs & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab('investors')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'investors'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.cityInvestorsTab} ({cityInvestors.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('offers')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'offers'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.cityOffersTab} ({cityOffers.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('portals')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'portals'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.cityPortalsTab} ({meta.portals.length})
          </button>
        </div>

        {activeTab === 'investors' && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(['all', 'residential', 'tourism'] as const).map((lt) => (
                <button
                  key={lt}
                  type="button"
                  onClick={() => setLandTypeFilter(lt)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    landTypeFilter === lt
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lt === 'all' ? t.filterAllLandTypes : t.landTypes[lt]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(['all', 'gulf', 'europe', 'america'] as const).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    regionFilter === reg
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {reg === 'all' ? t.filterAllRegions : t.regions[reg]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'investors' && (
        <div className="space-y-4">
          {filteredInvestors.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-sm text-slate-600">{t.noInvestorsMatch}</p>
              <button
                type="button"
                onClick={() => {
                  setLandTypeFilter('all');
                  setRegionFilter('all');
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
                onMarkReviewed={onMarkReviewed}
                highlighted={inv.id === highlightedInvestorId}
              />
            ))
          )}
        </div>
      )}

      {activeTab === 'offers' && (
        <div className="space-y-4">
          {cityOffers.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-sm text-slate-600">{t.noOffersYet}</p>
              <button
                type="button"
                onClick={() => onAddOfferInCity(cityId)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addOfferBtn}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {cityOffers.map((off) => (
                <div
                  key={off.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-slate-500">
                        <span
                          className={
                            off.status === 'published'
                              ? 'text-[#0F5132] font-semibold'
                              : 'text-amber-700 font-semibold'
                          }
                        >
                          {off.status === 'published' ? t.statusPublished : t.statusDraft}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t.landTypes[off.landType]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-800 tabular-nums">
                          {off.landSize}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {off.capitalRequired}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {off.title[language]}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {off.summary[language]}
                    </p>
                    <div className="text-xs text-slate-500">
                      <span>{t.offerDealTypeLabel}: </span>
                      <span className="font-medium text-slate-800">{off.dealType[language]}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleOfferPublish(off)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                    >
                      {off.status === 'published' ? t.unpublishOfferBtn : t.publishOfferBtn}
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEditOffer(off)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>{t.editOfferBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteOffer(off.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.deleteOfferBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'portals' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {meta.portals.map((portal) => (
              <div
                key={portal.url + portal.name}
                className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Globe className="w-4 h-4 text-[#0F5132] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {portal.name}
                    </div>
                    <div className="font-mono text-xs text-slate-500 truncate">{portal.url}</div>
                  </div>
                </div>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-white hover:text-[#0F5132] whitespace-nowrap shrink-0"
                >
                  <span>{t.visitPortal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          {cityPortals.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {cityPortals.map((sp) => (
                <div key={sp.id} className="px-5 py-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">{sp.portalName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatShortDate(sp.scannedAt, language)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700">{sp.headline[language]}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
