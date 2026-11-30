import React, { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, ArrowUpRight } from 'lucide-react';
import type { CityId, InvestmentOffer, Language } from '../types';
import { CITIES } from '../sectors';
import { TRANSLATIONS } from '../i18n';

interface MyOffersViewProps {
  language: Language;
  offers: InvestmentOffer[];
  onAddOffer: () => void;
  onEditOffer: (offer: InvestmentOffer) => void;
  onTogglePublish: (offer: InvestmentOffer) => void;
  onDeleteOffer: (offerId: string) => void;
  onOpenCity: (cityId: CityId) => void;
}

export const MyOffersView: React.FC<MyOffersViewProps> = ({
  language,
  offers,
  onAddOffer,
  onEditOffer,
  onTogglePublish,
  onDeleteOffer,
  onOpenCity,
}) => {
  const t = TRANSLATIONS[language];
  const [cityFilter, setCityFilter] = useState<CityId | 'all'>('all');

  const filteredOffers = useMemo(() => {
    if (cityFilter === 'all') return offers;
    return offers.filter((o) => o.city === cityFilter);
  }, [offers, cityFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">{t.myOffersTitle}</h1>
          <p className="text-sm text-slate-600">{t.myOffersSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={onAddOffer}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addOfferBtn}</span>
        </button>
      </div>

      {/* City Filter Bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto">
        <button
          type="button"
          onClick={() => setCityFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            cityFilter === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.filterAllCities} ({offers.length})
        </button>
        {CITIES.map((c) => {
          const count = offers.filter((o) => o.city === c.id).length;
          return (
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
              {t.cities[c.id].name} ({count})
            </button>
          );
        })}
      </div>

      {/* Offers Grid */}
      {filteredOffers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">{t.noOffersYet}</p>
          <button
            type="button"
            onClick={onAddOffer}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addOfferBtn}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredOffers.map((offer) => (
            <article
              key={offer.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <span
                      className={
                        offer.status === 'published'
                          ? 'text-[#0F5132] font-semibold'
                          : 'text-amber-700 font-semibold'
                      }
                    >
                      {offer.status === 'published' ? t.statusPublished : t.statusDraft}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.cities[offer.city].name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.landTypes[offer.landType]}</span>
                  </div>

                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {offer.capitalRequired}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {offer.title[language]}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{offer.summary[language]}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                  <div>
                    <span className="text-slate-500">{t.offerLandSizeLabel}: </span>
                    <span className="font-mono font-medium text-slate-800 tabular-nums">
                      {offer.landSize}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">{t.offerDealTypeLabel}: </span>
                    <span className="font-medium text-slate-800">{offer.dealType[language]}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTogglePublish(offer)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      offer.status === 'published'
                        ? 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                        : 'bg-[#0F5132] text-white hover:bg-[#0B3E26]'
                    }`}
                  >
                    {offer.status === 'published' ? t.unpublishOfferBtn : t.publishOfferBtn}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCity(offer.city)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0F5132] hover:bg-[#0F5132]/5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.pitchToInvestors}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditOffer(offer)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{t.editOfferBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteOffer(offer.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.deleteOfferBtn}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
