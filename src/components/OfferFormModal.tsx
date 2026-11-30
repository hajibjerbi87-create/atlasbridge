import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { CityId, InvestmentOffer, LandType, Language } from '../types';
import { CITIES, LAND_TYPES } from '../sectors';
import { TRANSLATIONS } from '../i18n';

interface OfferFormModalProps {
  open: boolean;
  initialOffer?: InvestmentOffer | null;
  defaultCity?: CityId;
  language: Language;
  onClose: () => void;
  onSave: (
    data: {
      title: string;
      city: CityId;
      landType: LandType;
      landSize: string;
      capitalRequired: string;
      targetReturn: string;
      dealType: string;
      summary: string;
      status: 'draft' | 'published';
    },
    editingId?: string
  ) => Promise<void>;
}

export const OfferFormModal: React.FC<OfferFormModalProps> = ({
  open,
  initialOffer,
  defaultCity = 'tangier',
  language,
  onClose,
  onSave,
}) => {
  const t = TRANSLATIONS[language];
  const [title, setTitle] = useState('');
  const [city, setCity] = useState<CityId>(defaultCity);
  const [landType, setLandType] = useState<LandType>('residential');
  const [landSize, setLandSize] = useState('20,000 m²');
  const [capitalRequired, setCapitalRequired] = useState('$18M');
  const [targetReturn, setTargetReturn] = useState('16% IRR · Titled Freehold');
  const [dealType, setDealType] = useState('Direct Land Sale or JV');
  const [summary, setSummary] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialOffer) {
        setTitle(initialOffer.title[language]);
        setCity(initialOffer.city);
        setLandType(initialOffer.landType);
        setLandSize(initialOffer.landSize);
        setCapitalRequired(initialOffer.capitalRequired);
        setTargetReturn(initialOffer.targetReturn);
        setDealType(initialOffer.dealType[language]);
        setSummary(initialOffer.summary[language]);
      } else {
        setTitle('');
        setCity(defaultCity);
        setLandType('residential');
        setLandSize('20,000 m² (2.0 Hectares)');
        setCapitalRequired('$18M');
        setTargetReturn('16% IRR · Titled Freehold');
        setDealType(
          language === 'ar'
            ? 'بيع مباشر للأرض أو شراكة تطوير'
            : language === 'fr'
            ? 'Cession foncière ou Co-promotion'
            : 'Direct Land Sale or Development JV'
        );
        setSummary('');
      }
    }
  }, [open, initialOffer, defaultCity, language]);

  if (!open) return null;

  const submitWithStatus = async (status: 'draft' | 'published') => {
    if (!title.trim()) return;
    setIsSaving(true);
    try {
      await onSave(
        {
          title: title.trim(),
          city,
          landType,
          landSize: landSize.trim() || '20,000 m²',
          capitalRequired: capitalRequired.trim() || '$15M',
          targetReturn: targetReturn.trim() || '16% IRR',
          dealType: dealType.trim() || 'Direct Sale / JV',
          summary: summary.trim(),
          status,
        },
        initialOffer?.id
      );
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {initialOffer ? t.offerFormEditTitle : t.offerFormCreateTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitWithStatus('published');
          }}
          className="p-6 space-y-4 max-h-[80vh] overflow-y-auto"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {t.offerTitleLabel}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerCityLabel}
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value as CityId)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t.cities[c.id].name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerLandTypeLabel}
              </label>
              <select
                value={landType}
                onChange={(e) => setLandType(e.target.value as LandType)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              >
                {LAND_TYPES.map((lt) => (
                  <option key={lt} value={lt}>
                    {t.landTypes[lt]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerLandSizeLabel}
              </label>
              <input
                type="text"
                required
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerCapitalLabel}
              </label>
              <input
                type="text"
                required
                value={capitalRequired}
                onChange={(e) => setCapitalRequired(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerReturnLabel}
              </label>
              <input
                type="text"
                required
                value={targetReturn}
                onChange={(e) => setTargetReturn(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.offerDealTypeLabel}
              </label>
              <input
                type="text"
                required
                value={dealType}
                onChange={(e) => setDealType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {t.offerSummaryLabel}
            </label>
            <textarea
              rows={4}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.cancel}
            </button>
            <button
              type="button"
              disabled={isSaving || !title.trim()}
              onClick={() => submitWithStatus('draft')}
              className="px-4 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.saveDraft}
            </button>
            <button
              type="submit"
              disabled={isSaving || !title.trim()}
              className="px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] disabled:opacity-60 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.saveAndPublish}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
