import React, { useState } from 'react';
import { Mail, Phone, CalendarPlus, Check, Copy, ExternalLink, Linkedin } from 'lucide-react';
import type { CityId, InvestorRequest, Language } from '../types';
import { TRANSLATIONS, formatShortDate } from '../i18n';

interface InvestorCardProps {
  investor: InvestorRequest;
  language: Language;
  onRequestMeeting: (investor: InvestorRequest) => void;
  onOpenCity?: (cityId: CityId) => void;
  onMarkReviewed?: (investorId: string) => void;
  highlighted?: boolean;
}

export const InvestorCard: React.FC<InvestorCardProps> = ({
  investor,
  language,
  onRequestMeeting,
  onOpenCity,
  onMarkReviewed,
  highlighted,
}) => {
  const t = TRANSLATIONS[language];
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1600);
  };

  const hasEmail = Boolean(
    investor.email && investor.email !== 'Not Found' && investor.email !== 'Not publicly listed'
  );
  const hasPhone = Boolean(
    investor.phone && investor.phone !== 'Not Found' && investor.phone !== 'Not publicly listed'
  );
  const hasLinkedin = Boolean(
    investor.linkedin &&
      investor.linkedin !== 'Not Found' &&
      investor.linkedin !== 'Not publicly listed'
  );

  const statusText =
    investor.status === 'meeting_requested'
      ? t.statusMeetingRequested
      : investor.status === 'new'
      ? t.statusNew
      : t.statusReviewed;

  const statusColorClass =
    investor.status === 'meeting_requested'
      ? 'text-[#0F5132] font-semibold'
      : investor.status === 'new'
      ? 'text-amber-700 font-semibold'
      : 'text-slate-500 font-medium';

  return (
    <article
      onMouseEnter={() => {
        if (investor.status === 'new' && onMarkReviewed) {
          onMarkReviewed(investor.id);
        }
      }}
      className={`bg-white border rounded-xl p-5 transition-colors ${
        highlighted
          ? 'border-[#0F5132] ring-1 ring-[#0F5132]/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className={statusColorClass}>{statusText}</span>
            <span aria-hidden="true">·</span>
            <span>{investor.country}</span>
            <span aria-hidden="true">·</span>
            {onOpenCity ? (
              <button
                type="button"
                onClick={() => onOpenCity(investor.city)}
                className="font-medium text-slate-800 hover:text-[#0F5132] hover:underline cursor-pointer"
              >
                {t.cities[investor.city].name}
              </button>
            ) : (
              <span className="font-medium text-slate-800">{t.cities[investor.city].name}</span>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0F5132]">{t.landTypes[investor.landType]}</span>
          </div>

          <h3 className="font-display text-lg font-semibold text-slate-900">
            {investor.investorName}
          </h3>
          <p className="text-sm text-slate-600">
            {investor.organization} — {investor.role}
          </p>
        </div>

        <div className="flex flex-wrap md:flex-col md:items-end justify-between gap-3 shrink-0">
          <div className="text-start md:text-end">
            <div className="text-xs text-slate-500">{t.amountWanted}</div>
            <div className="font-mono text-base font-semibold text-slate-900 tabular-nums">
              {investor.amountWanted}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRequestMeeting(investor)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              investor.status === 'meeting_requested'
                ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                : 'bg-[#0F5132] text-white hover:bg-[#0B3E26]'
            }`}
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>
              {investor.status === 'meeting_requested' ? t.meetingRequested : t.requestMeeting}
            </span>
          </button>
        </div>
      </div>

      {/* Land Requirement Details */}
      <div className="py-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
          <div>
            <span className="text-slate-500">{t.cityLabel}: </span>
            <span className="font-semibold text-slate-900">{t.cities[investor.city].name}</span>
          </div>
          <div>
            <span className="text-slate-500">{t.landTypeLabel}: </span>
            <span className="font-semibold text-slate-900">{t.landTypes[investor.landType]}</span>
          </div>
          <div>
            <span className="text-slate-500">{t.landSizeWantedLabel}: </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {investor.landSizeWanted}
            </span>
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">{t.mandateDetails}</div>
          <p className="text-sm text-slate-700 leading-relaxed">{investor.description[language]}</p>
        </div>

        <div className="text-xs">
          <span className="text-slate-500">{t.dealStructureLabel}: </span>
          <span className="font-medium text-slate-800">{investor.dealStructure[language]}</span>
        </div>
      </div>

      {/* Direct Contact Details: Email, Phone, LinkedIn */}
      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-700">
          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {hasEmail ? (
            <>
              <a
                href={`mailto:${investor.email}`}
                className="font-mono hover:text-[#0F5132] hover:underline"
              >
                {investor.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(investor.email, 'email')}
                aria-label={`${t.copyContact} ${t.emailLabel}`}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-[#0F5132]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </>
          ) : (
            <span className="text-slate-500">{t.notFound}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-slate-700">
          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {hasPhone ? (
            <>
              <a
                href={`tel:${investor.phone.replace(/\s+/g, '')}`}
                dir="ltr"
                className="font-mono tabular-nums hover:text-[#0F5132] hover:underline"
              >
                {investor.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(investor.phone, 'phone')}
                aria-label={`${t.copyContact} ${t.phoneLabel}`}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-[#0F5132]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </>
          ) : (
            <span className="text-slate-500">{t.notFound}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-slate-700">
          <Linkedin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {hasLinkedin ? (
            <a
              href={investor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:text-[#0F5132] hover:underline"
            >
              <span>{t.linkedinLabel}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span className="text-slate-500">{t.notFound}</span>
          )}
        </div>
      </div>

      {/* Small Source Label under each investor card */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <span>{t.sourceLabel}:</span>
          {investor.sourceUrl ? (
            <a
              href={investor.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-[#0F5132] hover:underline"
            >
              <span>{investor.sourcePortal}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span className="font-medium text-slate-700">{investor.sourcePortal}</span>
          )}
        </div>

        <span className="font-mono tabular-nums">
          {formatShortDate(investor.discoveredAt, language)}
        </span>
      </div>
    </article>
  );
};
