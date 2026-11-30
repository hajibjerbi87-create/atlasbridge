import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import type {
  InvestmentOffer,
  InvestorRequest,
  Language,
  MeetingRequest,
  OwnerLandOffer,
} from '../types';
import { TRANSLATIONS } from '../i18n';

interface MeetingModalProps {
  investor: InvestorRequest | null;
  attachedOwnerLand?: OwnerLandOffer | null;
  offers: InvestmentOffer[];
  language: Language;
  onClose: () => void;
  onSubmit: (payload: {
    investorId: string;
    offerId?: string;
    offerTitle?: string;
    preferredDate: string;
    format: MeetingRequest['format'];
    message: string;
  }) => Promise<void>;
}

export const MeetingModal: React.FC<MeetingModalProps> = ({
  investor,
  attachedOwnerLand,
  offers,
  language,
  onClose,
  onSubmit,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedOfferId, setSelectedOfferId] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>(
    new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10)
  );
  const [format, setFormat] = useState<MeetingRequest['format']>('video');
  const [message, setMessage] = useState<string>('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);

  useEffect(() => {
    if (investor) {
      const matchingOffer =
        offers.find(
          (o) => o.city === investor.city && o.landType === investor.landType && o.status === 'published'
        ) ||
        offers.find((o) => o.city === investor.city) ||
        offers.find((o) => o.landType === investor.landType);
      setSelectedOfferId(matchingOffer?.id || '');
      setMessage('');
      setDraftError(null);
    }
  }, [investor, offers]);

  if (!investor) return null;

  const cityMatchingOffers = offers.filter((o) => o.city === investor.city);
  const otherOffers = offers.filter((o) => o.city !== investor.city);

  const handleDraftWithAgent = async () => {
    setIsDrafting(true);
    setDraftError(null);
    try {
      const res = await fetch('/api/agent/draft-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          investorId: investor.id,
          offerId: selectedOfferId || undefined,
          ownerLandId: attachedOwnerLand?.id || undefined,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate pitch');
      }
      setMessage(data.draft || '');
    } catch (err: any) {
      setDraftError(err.message);
    } finally {
      setIsDrafting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    const chosenOffer = offers.find((o) => o.id === selectedOfferId);
    const resolvedTitle =
      chosenOffer?.title[language] ||
      (attachedOwnerLand
        ? `${attachedOwnerLand.address} (${attachedOwnerLand.landSizeM2} m²)`
        : undefined);
    try {
      await onSubmit({
        investorId: investor.id,
        offerId: chosenOffer?.id || attachedOwnerLand?.id,
        offerTitle: resolvedTitle,
        preferredDate,
        format,
        message:
          message.trim() ||
          `Requesting a negotiation meeting regarding ${
            resolvedTitle || t.cities[investor.city].name
          }.`,
      });
      onClose();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="meeting-modal-title"
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="meeting-modal-title" className="font-display text-lg font-semibold text-slate-900">
              {t.meetingModalTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {investor.investorName} · {t.cities[investor.city].name} ·{' '}
              {t.landTypes[investor.landType]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            {t.meetingModalSubtitle}
          </div>

          {attachedOwnerLand && (
            <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg px-3.5 py-2.5 space-y-0.5">
              <div className="font-semibold">
                {t.cities[attachedOwnerLand.city].name} · {attachedOwnerLand.address}
              </div>
              <div className="font-mono">
                {attachedOwnerLand.landSizeM2} m² · {attachedOwnerLand.priceWanted} ·{' '}
                {attachedOwnerLand.documents === 'titled' ? t.docTitled : t.docNotTitled}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {t.selectOfferLabel}
            </label>
            <select
              value={selectedOfferId}
              onChange={(e) => setSelectedOfferId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
            >
              <option value="">{t.noOfferAttached}</option>
              {cityMatchingOffers.map((off) => (
                <option key={off.id} value={off.id}>
                  [{t.cities[off.city].name} · {t.landTypes[off.landType]}] {off.title[language]} (
                  {off.landSize})
                </option>
              ))}
              {otherOffers.map((off) => (
                <option key={off.id} value={off.id}>
                  [{t.cities[off.city].name} · {t.landTypes[off.landType]}] {off.title[language]} (
                  {off.landSize})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.meetingDateLabel}
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.meetingFormatLabel}
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as MeetingRequest['format'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
              >
                {Object.entries(t.formats).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-slate-700">{t.meetingMessageLabel}</label>
              <button
                type="button"
                onClick={handleDraftWithAgent}
                disabled={isDrafting}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] hover:underline cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isDrafting ? t.draftingMessage : t.draftWithAgent}</span>
              </button>
            </div>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`${investor.investorName}`}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
            />
            {draftError && <p className="text-xs text-red-600 mt-1">{draftError}</p>}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={isSending}
              className="px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] disabled:opacity-60 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSending ? t.sending : t.sendMeetingRequest}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
