import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import type {
  AppStateResponse,
  CityId,
  InvestmentOffer,
  InvestorRequest,
  LandType,
  Language,
  MeetingRequest,
  NotificationItem,
  OwnerLandOffer,
  RegionId,
} from './types';
import { CITIES } from './sectors';
import { TRANSLATIONS } from './i18n';
import { TopBar } from './components/TopBar';
import { Sidebar, type ActiveRoute } from './components/Sidebar';
import { OverviewView } from './components/OverviewView';
import { SectorWindowView } from './components/SectorWindowView';
import { InvestorRequestsView } from './components/InvestorRequestsView';
import { MyOffersView } from './components/MyOffersView';
import { MeetingsView } from './components/MeetingsView';
import { BigCompaniesAndLandsView } from './components/BigCompaniesAndLandsView';
import { MeetingModal } from './components/MeetingModal';
import { OfferFormModal } from './components/OfferFormModal';

function parseHashToRoute(hash: string): ActiveRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { type: 'overview' };
  if (clean === 'investors') return { type: 'investors' };
  if (clean === 'offers') return { type: 'offers' };
  if (clean === 'big-companies') return { type: 'big_companies' };
  if (clean === 'meetings') return { type: 'meetings' };
  if (clean.startsWith('city/')) {
    const id = clean.replace('city/', '') as CityId;
    if (CITIES.some((c) => c.id === id)) {
      return { type: 'city', cityId: id };
    }
  }
  return { type: 'overview' };
}

function routeToHash(route: ActiveRoute): string {
  switch (route.type) {
    case 'overview':
      return '#/';
    case 'investors':
      return '#/investors';
    case 'offers':
      return '#/offers';
    case 'big_companies':
      return '#/big-companies';
    case 'meetings':
      return '#/meetings';
    case 'city':
      return `#/city/${route.cityId}`;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [route, setRoute] = useState<ActiveRoute>(() =>
    parseHashToRoute(window.location.hash)
  );
  const [state, setState] = useState<AppStateResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [isScanning, setIsScanning] = useState(false);
  const [scanBanner, setScanBanner] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [meetingInvestor, setMeetingInvestor] = useState<InvestorRequest | null>(null);
  const [attachedOwnerLand, setAttachedOwnerLand] = useState<OwnerLandOffer | null>(null);
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<InvestmentOffer | null>(null);
  const [offerDefaultCity, setOfferDefaultCity] = useState<CityId>('tangier');
  const [highlightedInvestorId, setHighlightedInvestorId] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: ActiveRoute) => {
    setRoute(next);
    window.location.hash = routeToHash(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const fetchState = useCallback(async () => {
    try {
      const res = await fetch('/api/state');
      if (!res.ok) throw new Error('Failed to load workspace state');
      const data = (await res.json()) as AppStateResponse;
      setState(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchState();
  }, [fetchState]);

  const investorCountsByCity = useMemo(() => {
    const counts: Record<CityId, number> = {
      tangier: 0,
      rabat: 0,
      casablanca: 0,
      agadir: 0,
      marrakech: 0,
    };
    if (!state) return counts;
    for (const inv of state.investors) {
      counts[inv.city] = (counts[inv.city] || 0) + 1;
    }
    return counts;
  }, [state]);

  const breadcrumb = useMemo(() => {
    switch (route.type) {
      case 'overview':
        return t.navOverview;
      case 'investors':
        return t.navInvestors;
      case 'offers':
        return t.navOffers;
      case 'big_companies':
        return t.navBigCompanies;
      case 'meetings':
        return t.navMeetings;
      case 'city':
        return `${t.navCitiesGroup} / ${t.cities[route.cityId].name}`;
    }
  }, [route, t]);

  const handleRunScan = async (params?: {
    command?: string;
    city?: CityId | 'all';
    landType?: LandType | 'all';
    region?: RegionId | 'all';
  }) => {
    setIsScanning(true);
    setScanBanner(null);
    const activeCity =
      params?.city ?? (route.type === 'city' ? route.cityId : 'tangier');

    try {
      const res = await fetch('/api/agent/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: params?.command,
          city: activeCity,
          landType: params?.landType || 'all',
          region: params?.region || 'all',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Search failed');
      }
      await fetchState();
      setHighlightedInvestorId(data.investor?.id || null);
      if (data.targetCity) {
        navigate({ type: 'city', cityId: data.targetCity });
      }
      setScanBanner({
        type: 'success',
        message: `${t.scanSuccessBanner} ${data.investor?.organization || ''} (${
          data.investor?.sourcePortal || ''
        })`,
      });
    } catch (err: any) {
      setScanBanner({
        type: 'error',
        message: `${t.scanErrorBanner} ${err.message}`,
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleMarkAllRead = async () => {
    await fetch('/api/notifications/read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ all: true }),
    });
    setState((prev) =>
      prev
        ? {
            ...prev,
            notifications: prev.notifications.map((n) => ({ ...n, read: true })),
          }
        : prev
    );
  };

  const handleSelectNotification = async (notif: NotificationItem) => {
    await fetch('/api/notifications/read', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: notif.id }),
    });
    setState((prev) =>
      prev
        ? {
            ...prev,
            notifications: prev.notifications.map((n) =>
              n.id === notif.id ? { ...n, read: true } : n
            ),
          }
        : prev
    );
    setHighlightedInvestorId(notif.investorId);
    navigate({ type: 'city', cityId: notif.city });
  };

  const handleMarkInvestorReviewed = async (investorId: string) => {
    setState((prev) =>
      prev
        ? {
            ...prev,
            investors: prev.investors.map((i) =>
              i.id === investorId && i.status === 'new' ? { ...i, status: 'reviewed' } : i
            ),
          }
        : prev
    );
    await fetch(`/api/investors/${investorId}/review`, { method: 'POST' });
  };

  const handleSubmitMeeting = async (payload: {
    investorId: string;
    offerId?: string;
    offerTitle?: string;
    preferredDate: string;
    format: MeetingRequest['format'];
    message: string;
  }) => {
    const res = await fetch('/api/meetings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await fetchState();
    }
  };

  const handleSaveOffer = async (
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
  ) => {
    const body = {
      city: data.city,
      landType: data.landType,
      landSize: data.landSize,
      capitalRequired: data.capitalRequired,
      targetReturn: data.targetReturn,
      status: data.status,
      title: { [language]: data.title },
      dealType: { [language]: data.dealType },
      summary: { [language]: data.summary },
    };

    if (editingId) {
      await fetch(`/api/offers/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    } else {
      await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    }
    await fetchState();
  };

  const handleToggleOfferPublish = async (offer: InvestmentOffer) => {
    const nextStatus = offer.status === 'published' ? 'draft' : 'published';
    await fetch(`/api/offers/${offer.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    await fetchState();
  };

  const handleDeleteOffer = async (offerId: string) => {
    await fetch(`/api/offers/${offerId}`, { method: 'DELETE' });
    await fetchState();
  };

  const handleAddOwnerLand = async (land: Omit<OwnerLandOffer, 'id' | 'createdAt'>) => {
    await fetch('/api/owner-lands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(land),
    });
    await fetchState();
  };

  const handleDeleteOwnerLand = async (id: string) => {
    await fetch(`/api/owner-lands/${id}`, { method: 'DELETE' });
    await fetchState();
  };

  return (
    <div className="min-h-screen flex bg-[#F7F8FA] text-slate-900">
      <Sidebar
        language={language}
        route={route}
        onNavigate={navigate}
        investorCountsByCity={investorCountsByCity}
        totalInvestors={state?.investors.length ?? 0}
        totalOffers={state?.offers.length ?? 0}
        totalOwnerLands={state?.ownerLands?.length ?? 0}
        totalMeetings={state?.meetings.length ?? 0}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          language={language}
          onLanguageChange={setLanguage}
          breadcrumb={breadcrumb}
          notifications={state?.notifications ?? []}
          onMarkAllRead={handleMarkAllRead}
          onSelectNotification={handleSelectNotification}
          onRunScan={() => handleRunScan({ command: 'Search now' })}
          isScanning={isScanning}
          onToggleMobileNav={() => setMobileNavOpen(true)}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto space-y-6">
          {scanBanner && (
            <div
              className={`flex items-center justify-between gap-4 px-4 py-3 rounded-xl border text-xs font-medium ${
                scanBanner.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {scanBanner.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                )}
                <span>{scanBanner.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setScanBanner(null)}
                aria-label={t.dismiss}
                className="p-1 rounded hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {loading || !state ? (
            <div className="space-y-6 animate-pulse">
              <div className="h-24 bg-white border border-slate-200 rounded-xl" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="h-72 bg-white border border-slate-200 rounded-xl" />
                <div className="h-72 bg-white border border-slate-200 rounded-xl" />
              </div>
            </div>
          ) : (
            <>
              {route.type === 'overview' && (
                <OverviewView
                  language={language}
                  investors={state.investors}
                  offers={state.offers}
                  meetings={state.meetings}
                  portalSources={state.portalSources}
                  lastScanAt={state.lastScanAt}
                  onOpenCity={(cityId) => navigate({ type: 'city', cityId })}
                  onNavigateInvestors={() => navigate({ type: 'investors' })}
                  onNavigateOffers={() => navigate({ type: 'offers' })}
                  onNavigateMeetings={() => navigate({ type: 'meetings' })}
                  onRunCommand={(command) => handleRunScan({ command })}
                  isScanning={isScanning}
                />
              )}

              {route.type === 'city' && (
                <SectorWindowView
                  cityId={route.cityId}
                  language={language}
                  investors={state.investors}
                  offers={state.offers}
                  portalSources={state.portalSources}
                  onBackToOverview={() => navigate({ type: 'overview' })}
                  onSwitchCity={(cityId) => navigate({ type: 'city', cityId })}
                  onRequestMeeting={(inv) => setMeetingInvestor(inv)}
                  onMarkReviewed={handleMarkInvestorReviewed}
                  onAddOfferInCity={(cityId) => {
                    setEditingOffer(null);
                    setOfferDefaultCity(cityId);
                    setOfferModalOpen(true);
                  }}
                  onEditOffer={(offer) => {
                    setEditingOffer(offer);
                    setOfferDefaultCity(offer.city);
                    setOfferModalOpen(true);
                  }}
                  onToggleOfferPublish={handleToggleOfferPublish}
                  onDeleteOffer={handleDeleteOffer}
                  onRunCityScan={(cityId, landType, region) =>
                    handleRunScan({ city: cityId, landType, region })
                  }
                  isScanning={isScanning}
                  highlightedInvestorId={highlightedInvestorId}
                />
              )}

              {route.type === 'investors' && (
                <InvestorRequestsView
                  language={language}
                  investors={state.investors}
                  onRequestMeeting={(inv) => setMeetingInvestor(inv)}
                  onOpenCity={(cityId) => navigate({ type: 'city', cityId })}
                  onMarkReviewed={handleMarkInvestorReviewed}
                  highlightedInvestorId={highlightedInvestorId}
                />
              )}

              {route.type === 'offers' && (
                <MyOffersView
                  language={language}
                  offers={state.offers}
                  onAddOffer={() => {
                    setEditingOffer(null);
                    setOfferDefaultCity('tangier');
                    setOfferModalOpen(true);
                  }}
                  onEditOffer={(offer) => {
                    setEditingOffer(offer);
                    setOfferDefaultCity(offer.city);
                    setOfferModalOpen(true);
                  }}
                  onTogglePublish={handleToggleOfferPublish}
                  onDeleteOffer={handleDeleteOffer}
                  onOpenCity={(cityId) => navigate({ type: 'city', cityId })}
                />
              )}

              {route.type === 'big_companies' && (
                <BigCompaniesAndLandsView
                  language={language}
                  bigCompanies={state.bigCompanies ?? []}
                  ownerLands={state.ownerLands ?? []}
                  investors={state.investors}
                  onAddOwnerLand={handleAddOwnerLand}
                  onDeleteOwnerLand={handleDeleteOwnerLand}
                  onMatchBuyerMeeting={(buyer, ownerLand) => {
                    setAttachedOwnerLand(ownerLand);
                    setMeetingInvestor(buyer);
                  }}
                />
              )}

              {route.type === 'meetings' && (
                <MeetingsView
                  language={language}
                  meetings={state.meetings}
                  onOpenCity={(cityId) => navigate({ type: 'city', cityId })}
                />
              )}
            </>
          )}
        </main>
      </div>

      <MeetingModal
        investor={meetingInvestor}
        attachedOwnerLand={attachedOwnerLand}
        offers={state?.offers ?? []}
        language={language}
        onClose={() => {
          setMeetingInvestor(null);
          setAttachedOwnerLand(null);
        }}
        onSubmit={handleSubmitMeeting}
      />

      <OfferFormModal
        open={offerModalOpen}
        initialOffer={editingOffer}
        defaultCity={offerDefaultCity}
        language={language}
        onClose={() => {
          setOfferModalOpen(false);
          setEditingOffer(null);
        }}
        onSave={handleSaveOffer}
      />
    </div>
  );
}
