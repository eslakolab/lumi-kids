import React, { useState } from 'react';
import {
  Sparkles,
  Home,
  CreditCard,
  ShieldCheck,
  UserCheck,
  Settings,
  Bell,
  Award,
  Users,
} from 'lucide-react';
import { ChildAvatar } from '../data/avatarData';
import { useLanguage } from '../context/LanguageContext';
import { useSubscription } from '../context/SubscriptionContext';
import { resolveAssetUrl } from '../utils/assetResolver';
import { useAuth } from '../context/AuthContext';
import { ParentalGateModal } from './ParentalGateModal';
import { PWAInstallButton } from './PWAInstallButton';
import { LanguageSelector } from './LanguageSelector';

export type AppNavTab =
  | 'home'
  | 'stories'
  | 'words'
  | 'sentences'
  | 'letters'
  | 'spelling'
  | 'math'
  | 'animals'
  | 'chemistry'
  | 'coloring'
  | 'games'
  | 'focus'
  | 'plans'
  | 'avatar'
  | 'privacy'
  | 'admin'
  | 'parent';

interface HeaderNavProps {
  activeTab: AppNavTab;
  setActiveTab: (tab: AppNavTab) => void;
  currentAvatar?: ChildAvatar;
  childName?: string;
  onOpenAuth?: () => void;
  onOpenNotifications?: () => void;
  onOpenRewards?: () => void;
  unreadCount?: number;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  setActiveTab,
  currentAvatar,
  childName,
  onOpenAuth,
  onOpenNotifications,
  onOpenRewards,
  unreadCount = 0,
}) => {
  const { t } = useLanguage();
  const { isSubscribed } = useSubscription();
  const { user, isAuthenticated } = useAuth();
  const [isParentalGateOpen, setIsParentalGateOpen] = useState(false);

  // Commercial subscription plans guarded by Parental Gate for Google Play Families Policy
  const handlePlansClick = () => {
    if (isSubscribed) {
      setActiveTab('plans');
    } else {
      setIsParentalGateOpen(true);
    }
  };

  const handleParentalGateSuccess = () => {
    setIsParentalGateOpen(false);
    setActiveTab('plans');
  };

  const navItems: Array<{ key: AppNavTab; label: string; isAccent?: boolean }> = [
    { key: 'home', label: t('navHome') },
    { key: 'letters', label: t('navLetters') },
    { key: 'spelling', label: t('navSpelling') },
    { key: 'words', label: t('navWords') },
    { key: 'stories', label: t('navStories') },
    { key: 'math', label: t('navMath') },
    { key: 'focus', label: t('navFocus'), isAccent: true },
    { key: 'animals', label: t('navScience') },
    { key: 'chemistry', label: t('navChemistry') },
    { key: 'coloring', label: t('navColoring') },
    { key: 'games', label: t('navGames') },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-amber-200/80 shadow-2xs">
        <div className="w-full px-3 sm:px-5 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-amber-500 rounded-xl"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-amber-950 tracking-tight whitespace-nowrap shrink-0">
              {t('appName')}
            </span>
          </button>

          {/* Zone 2: Desktop Category Navigation Links */}
          <nav
            aria-label={t('exploreCategories')}
            className="hidden 2xl:flex items-center gap-1 text-sm font-bold text-slate-700 overflow-x-auto scrollbar-none min-w-0"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`px-2.5 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? item.isAccent
                        ? 'bg-purple-100 text-purple-950 font-black'
                        : 'bg-amber-100 text-amber-950 font-black'
                      : 'hover:text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {item.key === 'home' && <Home className="w-4 h-4 shrink-0" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact Utility & Profile Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton variant="header" />

            {/* Badges & Rewards */}
            <button
              type="button"
              onClick={onOpenRewards}
              className="min-h-[38px] min-w-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl border border-amber-300 bg-amber-100/80 hover:bg-amber-200 text-amber-950 text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
              title={t('navRewards')}
            >
              <Award className="w-4 h-4 text-amber-700 shrink-0" />
              <span className="hidden xl:inline">{t('navRewards')}</span>
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={onOpenNotifications}
              className="relative min-h-[38px] min-w-[38px] px-2 py-1.5 rounded-xl border border-amber-200 bg-amber-50/70 hover:bg-amber-100 text-amber-900 text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
              title={t('navNotifications')}
            >
              <Bell className="w-4 h-4 text-amber-700 shrink-0" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white rounded-full text-[10px] flex items-center justify-center font-black tabular-nums border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Language Selector beside Settings / Parent Area */}
            <LanguageSelector variant="header" />

            {/* Parent Portal */}
            <button
              type="button"
              onClick={() => setActiveTab('parent')}
              className={`min-h-[38px] min-w-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl border text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'parent'
                  ? 'bg-teal-700 text-white border-teal-800'
                  : 'bg-teal-50 hover:bg-teal-100 border-teal-200 text-teal-900'
              }`}
              title={t('navParent')}
            >
              <Users className={`w-4 h-4 shrink-0 ${activeTab === 'parent' ? 'text-white' : 'text-teal-700'}`} />
              <span className="hidden lg:inline">{t('navParent')}</span>
            </button>

            {/* Admin Console (Authenticated Admins Only) */}
            {user?.role === 'admin' && (
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`min-h-[38px] min-w-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl border text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'admin'
                    ? 'bg-amber-600 text-white border-amber-700'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                }`}
                title={t('navAdmin')}
              >
                <Settings className="w-4 h-4 shrink-0" />
                <span className="hidden xl:inline">{t('navAdmin')}</span>
              </button>
            )}

            {/* Child Safety & Settings */}
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className={`min-h-[38px] min-w-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl border text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'privacy'
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800'
              }`}
              title={t('navPrivacy')}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">{t('navPrivacy')}</span>
            </button>

            {/* Cloud Account */}
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:flex min-h-[38px] px-2.5 py-1.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-black transition-colors cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0"
              title={t('navMyAccount')}
            >
              <UserCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="hidden xl:inline truncate max-w-[100px]">
                {isAuthenticated ? user?.name?.split(' ')[0] || t('navMyAccount') : t('navSignIn')}
              </span>
            </button>

            {/* Avatar Profile */}
            <button
              type="button"
              onClick={() => setActiveTab('avatar')}
              className={`min-h-[38px] p-1 pe-1 sm:pe-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer border shrink-0 ${
                activeTab === 'avatar'
                  ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300'
                  : 'bg-amber-50/80 hover:bg-amber-100 border-amber-200'
              }`}
              title={t('navAvatar')}
            >
              <div className="w-7 h-7 rounded-full overflow-hidden border border-white bg-white shrink-0">
                <img
                  src={resolveAssetUrl(
                    currentAvatar?.image || '/src/assets/images/avatar_boy_explorer_1793016699238.jpg'
                  )}
                  alt={currentAvatar?.name || t('navAvatar')}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-black text-amber-950 hidden md:inline truncate max-w-[90px]">
                {childName || t('navAvatar')}
              </span>
            </button>

            {/* Subscription Plans */}
            <button
              type="button"
              onClick={handlePlansClick}
              className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-black transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'plans'
                  ? 'bg-amber-500 text-white border-amber-600'
                  : isSubscribed
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-amber-50 text-amber-950 hover:bg-amber-100 border-amber-300'
              }`}
            >
              <CreditCard
                className={`w-3.5 h-3.5 shrink-0 ${
                  activeTab === 'plans'
                    ? 'text-white'
                    : isSubscribed
                    ? 'text-emerald-600'
                    : 'text-amber-600'
                }`}
              />
              <span className="hidden sm:inline">
                {isSubscribed ? t('navManagePlans') : t('navPlans')}
              </span>
            </button>
          </div>
        </div>

        {/* Responsive Scrollable Category Strip (Mobile, Tablet, Laptop) */}
        <div className="2xl:hidden border-t border-amber-100 px-3 sm:px-5 lg:px-8 py-1.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none bg-amber-50/50">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === item.key
                  ? 'bg-amber-500 text-white shadow-2xs'
                  : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-100/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <ParentalGateModal
        isOpen={isParentalGateOpen}
        onSuccess={handleParentalGateSuccess}
        onClose={() => setIsParentalGateOpen(false)}
      />
    </>
  );
};
