import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, Terminal } from 'lucide-react';
import type {
  CityId,
  InvestmentOffer,
  InvestorRequest,
  Language,
  MeetingRequest,
  PortalSource,
} from '../types';
import { CITIES } from '../sectors';
import { TRANSLATIONS, formatShortDate } from '../i18n';

interface OverviewViewProps {
  language: Language;
  investors: InvestorRequest[];
  offers: InvestmentOffer[];
  meetings: MeetingRequest[];
  portalSources: PortalSource[];
  lastScanAt: string;
  onOpenCity: (cityId: CityId) => void;
  onNavigateInvestors: () => void;
  onNavigateOffers: () => void;
  onNavigateMeetings: () => void;
  onRunCommand: (command: string) => void;
  isScanning: boolean;
}

const QUICK_COMMANDS = [
  'Search Rabat Hotel Land',
  'Find buyers for Residential subdivision in Tangier',
  'Find buyers for Hotel land in Casablanca',
  'Search now',
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  language,
  investors,
  offers,
  meetings,
  portalSources,
  lastScanAt,
  onOpenCity,
  onNavigateInvestors,
  onNavigateOffers,
  onNavigateMeetings,
  onRunCommand,
  isScanning,
}) => {
  const t = TRANSLATIONS[language];
  const [commandInput, setCommandInput] = useState('');
  const publishedOffersCount = offers.filter((o) => o.status === 'published').length;

  const handleSubmitCommand = (e: React.FormEvent) => {
    e.preventDefault();
    onRunCommand(commandInput.trim() || 'Search now');
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {t.overviewTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.overviewSubtitle}
          </p>
        </div>
        <div className="text-xs text-slate-500 shrink-0">
          <span>{t.lastScanned}: </span>
          <span className="font-mono text-slate-700 tabular-nums">
            {formatShortDate(lastScanAt, language)}
          </span>
        </div>
      </div>

      {/* Agent Command Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
        <form onSubmit={handleSubmitCommand} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Terminal className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder={t.commandBarPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0F5132]"
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] disabled:opacity-60 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{isScanning ? t.scanningAgent : t.commandRunBtn}</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500">{t.commandQuickLabel}:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              disabled={isScanning}
              onClick={() => {
                setCommandInput(cmd);
                onRunCommand(cmd);
              }}
              className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <button
          type="button"
          onClick={onNavigateInvestors}
          className="p-5 text-start hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">{t.kpiInvestors}</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {investors.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {t.landTypes.residential} · {t.landTypes.tourism}
          </div>
        </button>

        <div className="p-5 text-start">
          <div className="text-xs font-medium text-slate-500">{t.kpiCapitalPipeline}</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[#0F5132] tabular-nums">
            $106M – $343M
          </div>
          <div className="mt-1 text-xs text-slate-500">{CITIES.length} {t.navCitiesGroup}</div>
        </div>

        <button
          type="button"
          onClick={onNavigateOffers}
          className="p-5 text-start hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">{t.kpiPublishedOffers}</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {publishedOffersCount}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {offers.length} {t.activeOffersCount}
          </div>
        </button>

        <button
          type="button"
          onClick={onNavigateMeetings}
          className="p-5 text-start hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500">{t.kpiMeetings}</div>
          <div className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {meetings.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">{t.navMeetings}</div>
        </button>
      </div>

      {/* 4 Independent Target City Windows (Tangier -> Casablanca -> Agadir -> Marrakech) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {t.citiesHeading}
          </h2>
          <p className="text-sm text-slate-600">{t.citiesSubheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CITIES.map((c) => {
            const cityInvestors = investors.filter((i) => i.city === c.id);
            const cityOffers = offers.filter((o) => o.city === c.id);
            const resCount = cityInvestors.filter((i) => i.landType === 'residential').length;
            const tourCount = cityInvestors.filter((i) => i.landType === 'tourism').length;

            return (
              <div
                key={c.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
              >
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  <img
                    src={c.imageUrl}
                    alt={t.cities[c.id].name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {c.order}. {t.cities[c.id].name}
                    </h3>
                    <span className="font-mono text-xs font-medium text-slate-200 tabular-nums">
                      {cityInvestors.length} {t.activeInvestorsCount}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-800 tabular-nums">
                        {t.landTypes.residential}: {resCount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-medium text-slate-800 tabular-nums">
                        {t.landTypes.tourism}: {tourCount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-medium text-slate-800 tabular-nums">
                        {cityOffers.length} {t.activeOffersCount}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t.cities[c.id].shortDesc}
                    </p>

                    <div className="text-xs text-slate-500">
                      <span>{t.keyZones}: </span>
                      <span className="text-slate-800 font-medium">{c.zones.join(' · ')}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCity(c.id)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-[#0F5132] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.openCityWindow}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Sources Intelligence */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {t.moroccoPortalsHeading}
          </h2>
          <p className="text-sm text-slate-600">{t.moroccoPortalsSubheading}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {portalSources.slice(0, 6).map((src) => (
            <div
              key={src.id}
              className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">{src.portalName}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onOpenCity(src.city)}
                    className="text-[#0F5132] hover:underline cursor-pointer"
                  >
                    {t.cities[src.city].name}
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>{t.landTypes[src.landType]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {formatShortDate(src.scannedAt, language)}
                  </span>
                </div>
                <p className="text-sm text-slate-700">{src.headline[language]}</p>
              </div>

              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-white hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>{t.visitPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
