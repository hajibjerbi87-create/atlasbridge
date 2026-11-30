import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, RefreshCw, CheckCheck, ArrowUpRight } from 'lucide-react';
import type { Language, NotificationItem } from '../types';
import { TRANSLATIONS, formatShortDate } from '../i18n';

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  breadcrumb: string;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSelectNotification: (notif: NotificationItem) => void;
  onRunScan: () => void;
  isScanning: boolean;
  onToggleMobileNav: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  language,
  onLanguageChange,
  breadcrumb,
  notifications,
  onMarkAllRead,
  onSelectNotification,
  onRunScan,
  isScanning,
  onToggleMobileNav,
}) => {
  const t = TRANSLATIONS[language];
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileNav}
          aria-label="Toggle navigation"
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm text-slate-600 min-w-0">
          <span className="font-display font-semibold text-slate-900 whitespace-nowrap shrink-0 lg:hidden">
            {t.brandName}
          </span>
          <span className="text-slate-300 lg:hidden" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-slate-700 truncate">{breadcrumb}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div
          className="flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200"
          role="group"
          aria-label="Language switcher"
        >
          {(['en', 'ar', 'fr'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onLanguageChange(lang)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === lang
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'en' ? 'EN' : lang === 'ar' ? 'العربية' : 'FR'}
            </button>
          ))}
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={t.notifications}
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              className={`absolute top-full mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50 ${
                language === 'ar' ? 'left-0' : 'right-0'
              }`}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <span>{t.notifications}</span>
                  {unreadCount > 0 && (
                    <span className="font-mono text-amber-700 tabular-nums">
                      ({unreadCount} {t.unreadLeads})
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="flex items-center gap-1 text-xs font-medium text-[#0F5132] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>{t.markAllRead}</span>
                  </button>
                )}
              </div>

              <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center text-xs text-slate-500">
                    {t.noNotifications}
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <button
                      key={notif.id}
                      type="button"
                      onClick={() => {
                        onSelectNotification(notif);
                        setNotifOpen(false);
                      }}
                      className={`w-full text-start px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        !notif.read ? 'bg-amber-50/40' : 'bg-white'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span>{t.cities[notif.city].name}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t.landTypes[notif.landType]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatShortDate(notif.createdAt, language)}
                          </span>
                        </div>
                        <p
                          className={`text-xs leading-snug ${
                            !notif.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'
                          }`}
                        >
                          {notif.title[language]}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-2">{notif.body[language]}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onRunScan}
          disabled={isScanning}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] disabled:opacity-60 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? t.scanningAgent : t.runDailyScan}</span>
        </button>
      </div>
    </header>
  );
};
