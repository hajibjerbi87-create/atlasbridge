import React from 'react';
import { CalendarClock } from 'lucide-react';
import type { CityId, Language, MeetingRequest } from '../types';
import { TRANSLATIONS, formatShortDate } from '../i18n';

interface MeetingsViewProps {
  language: Language;
  meetings: MeetingRequest[];
  onOpenCity: (cityId: CityId) => void;
}

export const MeetingsView: React.FC<MeetingsViewProps> = ({
  language,
  meetings,
  onOpenCity,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-slate-900">{t.meetingsTitle}</h1>
        <p className="text-sm text-slate-600">{t.meetingsSubtitle}</p>
      </div>

      {meetings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <CalendarClock className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm text-slate-600 max-w-md mx-auto">{t.noMeetingsYet}</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {meetings.map((mtg) => (
            <div key={mtg.id} className="p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F5132]">{t.statusMeetingRequested}</span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenCity(mtg.city)}
                      className="hover:underline text-slate-700 cursor-pointer"
                    >
                      {t.cities[mtg.city].name}
                    </button>
                    <span aria-hidden="true">·</span>
                    <span>{t.landTypes[mtg.landType]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.formats[mtg.format]}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                    {mtg.investorName} — {mtg.organization}
                  </h3>
                </div>

                <div className="text-start sm:text-end text-xs">
                  <div className="text-slate-500">{t.meetingDateLabel}</div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {mtg.preferredDate}
                  </div>
                </div>
              </div>

              {mtg.offerTitle && (
                <div className="text-xs text-slate-700">
                  <span className="text-slate-500">{t.selectOfferLabel}: </span>
                  <span className="font-medium">{mtg.offerTitle}</span>
                </div>
              )}

              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {mtg.message}
              </p>

              <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                {formatShortDate(mtg.createdAt, language)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
