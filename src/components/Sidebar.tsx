import React from 'react';
import {
  LayoutGrid,
  Users,
  Briefcase,
  Building2,
  CalendarClock,
  MapPin,
  X,
} from 'lucide-react';
import type { CityId, Language } from '../types';
import { CITIES } from '../sectors';
import { TRANSLATIONS } from '../i18n';

export type ActiveRoute =
  | { type: 'overview' }
  | { type: 'investors' }
  | { type: 'offers' }
  | { type: 'big_companies' }
  | { type: 'meetings' }
  | { type: 'city'; cityId: CityId };

interface SidebarProps {
  language: Language;
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  investorCountsByCity: Record<CityId, number>;
  totalInvestors: number;
  totalOffers: number;
  totalOwnerLands: number;
  totalMeetings: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  language,
  route,
  onNavigate,
  investorCountsByCity,
  totalInvestors,
  totalOffers,
  totalOwnerLands,
  totalMeetings,
  mobileOpen,
  onCloseMobile,
}) => {
  const t = TRANSLATIONS[language];

  const handleNav = (next: ActiveRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const navItemClass = (active: boolean) =>
    `w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
      active
        ? 'bg-[#0F5132]/10 text-[#0F5132]'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const content = (
    <div className="flex flex-col h-full bg-white border-e border-slate-200 w-64 shrink-0">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
        <button
          type="button"
          onClick={() => handleNav({ type: 'overview' })}
          className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.brandName}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-md text-slate-500 hover:text-slate-900"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleNav({ type: 'overview' })}
            className={navItemClass(route.type === 'overview')}
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.navOverview}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'investors' })}
            className={navItemClass(route.type === 'investors')}
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <Users className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.navInvestors}</span>
            </span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">{totalInvestors}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'offers' })}
            className={navItemClass(route.type === 'offers')}
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <Briefcase className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.navOffers}</span>
            </span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">{totalOffers}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'big_companies' })}
            className={navItemClass(route.type === 'big_companies')}
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <Building2 className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.navBigCompanies}</span>
            </span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">{totalOwnerLands}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'meetings' })}
            className={navItemClass(route.type === 'meetings')}
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <CalendarClock className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.navMeetings}</span>
            </span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">{totalMeetings}</span>
          </button>
        </div>

        {/* Independent City Windows */}
        <div className="pt-4 border-t border-slate-200">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500">
            {t.navCitiesGroup}
          </div>
          <div className="space-y-1">
            {CITIES.map((c) => {
              const isActive = route.type === 'city' && route.cityId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleNav({ type: 'city', cityId: c.id })}
                  className={navItemClass(isActive)}
                >
                  <span className="flex items-center gap-2.5 min-w-0 truncate">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.cities[c.id].name}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {investorCountsByCity[c.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block h-screen sticky top-0 shrink-0">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
