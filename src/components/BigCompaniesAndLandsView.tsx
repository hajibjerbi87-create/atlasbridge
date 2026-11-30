import React, { useState, useMemo } from 'react';
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Plus,
  Search,
  ExternalLink,
  Users,
  Trash2,
  X,
  Upload,
  Check,
  Copy,
  CalendarPlus,
} from 'lucide-react';
import type {
  BigCompany,
  CompanyField,
  InvestorRequest,
  Language,
  OwnerLandOffer,
} from '../types';
import { TRANSLATIONS } from '../i18n';

interface BigCompaniesAndLandsViewProps {
  language: Language;
  bigCompanies: BigCompany[];
  ownerLands: OwnerLandOffer[];
  investors: InvestorRequest[];
  onAddOwnerLand: (land: Omit<OwnerLandOffer, 'id' | 'createdAt'>) => Promise<void>;
  onDeleteOwnerLand: (id: string) => Promise<void>;
  onMatchBuyerMeeting: (buyer: InvestorRequest, ownerLand: OwnerLandOffer) => void;
}

const COMPANY_FIELDS: CompanyField[] = ['Investment', 'Consulting', 'Construction', 'Real Estate'];

export const BigCompaniesAndLandsView: React.FC<BigCompaniesAndLandsViewProps> = ({
  language,
  bigCompanies,
  ownerLands,
  investors,
  onAddOwnerLand,
  onDeleteOwnerLand,
  onMatchBuyerMeeting,
}) => {
  const t = TRANSLATIONS[language];

  // Part 1 State: Big Companies Directory filters
  const [fieldFilter, setFieldFilter] = useState<CompanyField | 'all'>('all');
  const [companySearch, setCompanySearch] = useState('');

  // Part 2 State: Owner Land Form & Modals
  const [showAddForm, setShowAddForm] = useState(false);
  const [contactOwnerLand, setContactOwnerLand] = useState<OwnerLandOffer | null>(null);
  const [matchingLand, setMatchingLand] = useState<OwnerLandOffer | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Add Owner Land Form Fields
  const [ownerName, setOwnerName] = useState('');
  const [city, setCity] = useState<'tangier' | 'rabat' | 'casablanca'>('tangier');
  const [address, setAddress] = useState('');
  const [landSizeM2, setLandSizeM2] = useState('');
  const [landType, setLandType] = useState<'hotel' | 'residential'>('hotel');
  const [priceWanted, setPriceWanted] = useState('');
  const [documents, setDocuments] = useState<'titled' | 'not_titled'>('titled');
  const [photos, setPhotos] = useState<string[]>([]);
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const filteredCompanies = useMemo(() => {
    const q = companySearch.trim().toLowerCase();
    return bigCompanies.filter((comp) => {
      if (fieldFilter !== 'all' && comp.field !== fieldFilter) return false;
      if (q) {
        const hay = `${comp.name} ${comp.country} ${comp.cityAddress} ${comp.field} ${comp.description[language]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bigCompanies, fieldFilter, companySearch, language]);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).slice(0, 4).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSaveLand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim() || !address.trim() || !landSizeM2.trim() || !priceWanted.trim()) return;
    setIsSaving(true);
    try {
      await onAddOwnerLand({
        ownerName: ownerName.trim(),
        city,
        address: address.trim(),
        landSizeM2: landSizeM2.trim(),
        landType,
        priceWanted: priceWanted.trim(),
        documents,
        photos,
        ownerPhone: ownerPhone.trim() || 'Not Found',
        ownerEmail: ownerEmail.trim() || 'Not Found',
        description: description.trim(),
      });
      setOwnerName('');
      setAddress('');
      setLandSizeM2('');
      setPriceWanted('');
      setPhotos([]);
      setOwnerPhone('');
      setOwnerEmail('');
      setDescription('');
      setShowAddForm(false);
    } finally {
      setIsSaving(false);
    }
  };

  const matchedBuyersForLand = useMemo(() => {
    if (!matchingLand) return [];
    const targetType = matchingLand.landType === 'hotel' ? 'tourism' : 'residential';
    return investors.filter(
      (inv) => inv.city === matchingLand.city && inv.landType === targetType
    );
  }, [matchingLand, investors]);

  return (
    <div className="space-y-10">
      {/* Window Header */}
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {t.bigCompaniesTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">{t.bigCompaniesSubtitle}</p>
      </div>

      {/* PART 1 — BIG COMPANIES DIRECTORY */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {t.part1Title}
            </h2>
            <p className="text-sm text-slate-600">{t.part1Subtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setFieldFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  fieldFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.allFieldsFilter}
              </button>
              {COMPANY_FIELDS.map((field) => (
                <button
                  key={field}
                  type="button"
                  onClick={() => setFieldFilter(field)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    fieldFilter === field
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {field}
                </button>
              ))}
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={companySearch}
                onChange={(e) => setCompanySearch(e.target.value)}
                placeholder={t.companySearchPlaceholder}
                className="w-full ps-9 pe-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredCompanies.map((comp) => (
            <article
              key={comp.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#0F5132]">{comp.field}</span>
                    <span aria-hidden="true">·</span>
                    <span>{comp.country}</span>
                  </div>
                  <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {comp.name}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {comp.description[language]}
                </p>

                <div className="text-xs text-slate-600 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{comp.cityAddress}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <a
                  href={comp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0F5132] hover:underline"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{comp.website.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={`mailto:${comp.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-slate-700 hover:text-[#0F5132] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{comp.email}</span>
                </a>

                <a
                  href={`tel:${comp.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 font-mono text-slate-700 tabular-nums hover:text-[#0F5132] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{comp.phone}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PART 2 — LAND FOR SALE - FROM OWNERS */}
      <section className="space-y-5 pt-4 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              {t.part2Title}
            </h2>
            <p className="text-sm text-slate-600">{t.part2Subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addOwnerLandBtn}</span>
          </button>
        </div>

        {/* Add Owner Land Form */}
        {showAddForm && (
          <form
            onSubmit={handleSaveLand}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-display text-base font-semibold text-slate-900">
                {t.addOwnerLandBtn}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.ownerNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.offerCityLabel}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as 'tangier' | 'rabat' | 'casablanca')}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                >
                  <option value="tangier">{t.cities.tangier.name}</option>
                  <option value="rabat">{t.cities.rabat.name}</option>
                  <option value="casablanca">{t.cities.casablanca.name}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.offerLandTypeLabel}
                </label>
                <select
                  value={landType}
                  onChange={(e) => setLandType(e.target.value as 'hotel' | 'residential')}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                >
                  <option value="hotel">{t.ownerLandTypeHotel}</option>
                  <option value="residential">{t.ownerLandTypeResidential}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.landAddressLabel}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.landSizeM2Label}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 15,000"
                  value={landSizeM2}
                  onChange={(e) => setLandSizeM2(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.priceWantedLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. $12,000,000"
                  value={priceWanted}
                  onChange={(e) => setPriceWanted(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.landDocumentsLabel}
                </label>
                <select
                  value={documents}
                  onChange={(e) => setDocuments(e.target.value as 'titled' | 'not_titled')}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                >
                  <option value="titled">{t.docTitled}</option>
                  <option value="not_titled">{t.docNotTitled}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.ownerPhoneLabel}
                </label>
                <input
                  type="text"
                  required
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.ownerEmailLabel}
                </label>
                <input
                  type="email"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.ownerPhotosLabel}
              </label>
              <label className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs text-slate-600">
                <Upload className="w-4 h-4 text-slate-500" />
                <span>{t.uploadPhotosHint}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photos.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {photos.map((src, idx) => (
                    <div key={idx} className="relative w-20 h-14 rounded-lg overflow-hidden border border-slate-200">
                      <img src={src} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                        className="absolute top-0.5 end-0.5 p-0.5 bg-black/60 text-white rounded"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.ownerDescLabel}
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] disabled:opacity-60 rounded-lg cursor-pointer"
              >
                {t.saveOwnerLandBtn}
              </button>
            </div>
          </form>
        )}

        {/* Owner Lands Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {ownerLands.map((land) => (
            <article
              key={land.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              {land.photos && land.photos.length > 0 && (
                <div className="aspect-video bg-slate-100 overflow-hidden">
                  <img
                    src={land.photos[0]}
                    alt={land.address}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-500">
                      <span className="font-semibold text-[#0F5132]">
                        {land.landType === 'hotel'
                          ? t.ownerLandTypeHotel
                          : t.ownerLandTypeResidential}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-800">
                        {t.cities[land.city].name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          land.documents === 'titled'
                            ? 'text-[#0F5132] font-medium'
                            : 'text-amber-700 font-medium'
                        }
                      >
                        {land.documents === 'titled' ? t.docTitled : t.docNotTitled}
                      </span>
                    </div>

                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {land.priceWanted}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {land.address}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {t.ownerNameLabel}: <span className="font-medium text-slate-800">{land.ownerName}</span> ·{' '}
                      <span className="font-mono tabular-nums">{land.landSizeM2} m²</span>
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{land.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setContactOwnerLand(land)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.contactOwnerBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMatchingLand(land)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>{t.matchBuyerBtn}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteOwnerLand(land.id)}
                    aria-label={t.deleteOfferBtn}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Owner Modal */}
      {contactOwnerLand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
          <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <h3 className="font-display text-base font-semibold text-slate-900">
                {t.contactOwnerModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setContactOwnerLand(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div>
                <div className="text-xs text-slate-500">{t.ownerNameLabel}</div>
                <div className="font-semibold text-slate-900">{contactOwnerLand.ownerName}</div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {t.cities[contactOwnerLand.city].name} · {contactOwnerLand.address}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <a
                      href={`tel:${contactOwnerLand.ownerPhone.replace(/\s+/g, '')}`}
                      dir="ltr"
                      className="font-mono text-slate-900 hover:underline"
                    >
                      {contactOwnerLand.ownerPhone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactOwnerLand.ownerPhone, 'own-phone')}
                    className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {copiedKey === 'own-phone' ? (
                      <Check className="w-3.5 h-3.5 text-[#0F5132]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a
                      href={`mailto:${contactOwnerLand.ownerEmail}`}
                      className="font-mono text-slate-900 hover:underline"
                    >
                      {contactOwnerLand.ownerEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactOwnerLand.ownerEmail, 'own-email')}
                    className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {copiedKey === 'own-email' ? (
                      <Check className="w-3.5 h-3.5 text-[#0F5132]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Match With Buyer Modal */}
      {matchingLand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
          <div className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {t.matchedBuyersTitle}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.cities[matchingLand.city].name} ·{' '}
                  {matchingLand.landType === 'hotel'
                    ? t.ownerLandTypeHotel
                    : t.ownerLandTypeResidential}{' '}
                  · {matchingLand.landSizeM2} m² ({matchingLand.priceWanted})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMatchingLand(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[70vh] overflow-y-auto divide-y divide-slate-100">
              {matchedBuyersForLand.length === 0 ? (
                <p className="text-sm text-slate-600 py-6 text-center">{t.noMatchedBuyers}</p>
              ) : (
                matchedBuyersForLand.map((buyer) => (
                  <div
                    key={buyer.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs text-slate-500">
                        {buyer.country} · <span className="font-mono">{buyer.amountWanted}</span> ·{' '}
                        <span className="font-mono">{buyer.landSizeWanted}</span>
                      </div>
                      <div className="font-display text-sm font-semibold text-slate-900">
                        {buyer.investorName}
                      </div>
                      <div className="text-xs text-slate-600 line-clamp-2">
                        {buyer.description[language]}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const target = matchingLand;
                        setMatchingLand(null);
                        onMatchBuyerMeeting(buyer, target);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] text-white text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>{t.requestMeeting}</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
