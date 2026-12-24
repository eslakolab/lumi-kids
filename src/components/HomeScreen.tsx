import React, { useEffect, useState, useMemo } from 'react';
import {
  STAR_MASCOT_IMAGE,
  LION_IMAGE,
  CHEMISTRY_LAB_IMAGE,
  COLORING_STUDIO_IMAGE,
  SCHOOL_BUILDING_IMAGE,
} from '../data/initialData';
import { ChildAvatar } from '../data/avatarData';
import { soundManager } from '../utils/audio';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  X,
  ShieldCheck,
  CreditCard,
  Users,
  Award,
  Star,
  BookOpen,
  Bell,
  UserCheck,
  Play,
  Lock,
} from 'lucide-react';
import { AppNavTab } from './HeaderNav';
import { useLanguage } from '../context/LanguageContext';
import { useSubscription } from '../context/SubscriptionContext';
import { useAuth } from '../context/AuthContext';
import { rewardsService, CertificateData } from '../services/rewards';
import { PWAInstallButton } from './PWAInstallButton';
import { LanguageSelector } from './LanguageSelector';
import { resolveAssetUrl } from '../utils/assetResolver';

// Ensures the welcome speech only sounds ONCE per user session across the entire app
let hasSpokenWelcomeOnce = false;

interface HomeScreenProps {
  onNavigate: (tab: AppNavTab) => void;
  onOpenPlans: () => void;
  onOpenRewards: () => void;
  onOpenCertificate: (cert: CertificateData) => void;
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
  speechRate: number;
  currentAvatar: ChildAvatar;
  childName: string;
  unreadCount: number;
}

interface HomeCardItem {
  id: string;
  tab: AppNavTab;
  title: string;
  subtitle: string;
  symbol?: string;
  image?: string;
  borderColor: string;
  hoverBg: string;
  group: 'education' | 'games';
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onOpenPlans,
  onOpenRewards,
  onOpenCertificate,
  onOpenNotifications,
  onOpenAuth,
  speechRate,
  currentAvatar,
  childName,
  unreadCount,
}) => {
  const { direction, t } = useLanguage();
  const { isSubscribed } = useSubscription();
  const { progress } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Keep Arabic welcome voice unchanged for educational immersion
  useEffect(() => {
    if (hasSpokenWelcomeOnce) return;
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (!nav.userActivation?.hasBeenActive) return;

    hasSpokenWelcomeOnce = true;
    soundManager.playStarSparkle();
    const welcomeText = 'مَرْحَبًا بِكَ يَا بَطَلِي فِي لُومِي! اخْتَرْ قِسْمَكَ الْمُفَضَّلَ لِنَبْدَأَ التَّعَلُّمَ!';
    soundManager.speakArabic(welcomeText, speechRate);
  }, [speechRate]);

  const badges = useMemo(() => rewardsService.getAllBadges(), []);
  const unlockedBadges = badges.filter((b) => b.unlocked);

  const educationalCategories: HomeCardItem[] = useMemo(
    () => [
      {
        id: 'letters',
        tab: 'letters',
        title: t('secLettersTitle'),
        subtitle: t('secLettersSubtitle'),
        symbol: 'أ ب ت',
        borderColor: 'border-orange-200 hover:border-orange-400',
        hoverBg: 'hover:bg-orange-50/40',
        group: 'education',
      },
      {
        id: 'spelling',
        tab: 'spelling',
        title: t('secSpellingTitle'),
        subtitle: t('secSpellingSubtitle'),
        symbol: 'فَـ ـتَـ ـحَ',
        borderColor: 'border-amber-200 hover:border-amber-400',
        hoverBg: 'hover:bg-amber-50/40',
        group: 'education',
      },
      {
        id: 'words',
        tab: 'words',
        title: t('secWordsTitle'),
        subtitle: t('secWordsSubtitle'),
        image: SCHOOL_BUILDING_IMAGE,
        borderColor: 'border-amber-200 hover:border-amber-400',
        hoverBg: 'hover:bg-amber-50/40',
        group: 'education',
      },
      {
        id: 'stories',
        tab: 'stories',
        title: t('secStoriesTitle'),
        subtitle: t('secStoriesSubtitle'),
        image: resolveAssetUrl('/src/assets/images/story_park_scene_1792856464136.jpg'),
        borderColor: 'border-emerald-200 hover:border-emerald-400',
        hoverBg: 'hover:bg-emerald-50/40',
        group: 'education',
      },
      {
        id: 'math',
        tab: 'math',
        title: t('secMathTitle'),
        subtitle: t('secMathSubtitle'),
        symbol: '5 > 3',
        borderColor: 'border-teal-200 hover:border-teal-400',
        hoverBg: 'hover:bg-teal-50/40',
        group: 'education',
      },
      {
        id: 'animals',
        tab: 'animals',
        title: t('secScienceTitle'),
        subtitle: t('secScienceSubtitle'),
        image: LION_IMAGE,
        borderColor: 'border-sky-200 hover:border-sky-400',
        hoverBg: 'hover:bg-sky-50/40',
        group: 'education',
      },
    ],
    [t]
  );

  const gameCategories: HomeCardItem[] = useMemo(
    () => [
      {
        id: 'games',
        tab: 'games',
        title: t('secGamesTitle'),
        subtitle: t('secGamesSubtitle'),
        symbol: '🧩',
        borderColor: 'border-amber-200 hover:border-amber-400',
        hoverBg: 'hover:bg-amber-50/40',
        group: 'games',
      },
      {
        id: 'focus',
        tab: 'focus',
        title: t('secFocusTitle'),
        subtitle: t('secFocusSubtitle'),
        symbol: '🍎 ⚽ ❓',
        borderColor: 'border-purple-200 hover:border-purple-400',
        hoverBg: 'hover:bg-purple-50/40',
        group: 'games',
      },
      {
        id: 'coloring',
        tab: 'coloring',
        title: t('secColoringTitle'),
        subtitle: t('secColoringSubtitle'),
        image: COLORING_STUDIO_IMAGE,
        borderColor: 'border-rose-200 hover:border-rose-400',
        hoverBg: 'hover:bg-rose-50/40',
        group: 'games',
      },
      {
        id: 'chemistry',
        tab: 'chemistry',
        title: t('secChemistryTitle'),
        subtitle: t('secChemistrySubtitle'),
        image: CHEMISTRY_LAB_IMAGE,
        borderColor: 'border-indigo-200 hover:border-indigo-400',
        hoverBg: 'hover:bg-indigo-50/40',
        group: 'games',
      },
    ],
    [t]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEducation = normalizedQuery
    ? educationalCategories.filter(
        (c) =>
          c.title.toLowerCase().includes(normalizedQuery) ||
          c.subtitle.toLowerCase().includes(normalizedQuery) ||
          c.id.includes(normalizedQuery)
      )
    : educationalCategories;

  const filteredGames = normalizedQuery
    ? gameCategories.filter(
        (c) =>
          c.title.toLowerCase().includes(normalizedQuery) ||
          c.subtitle.toLowerCase().includes(normalizedQuery) ||
          c.id.includes(normalizedQuery)
      )
    : gameCategories;

  const hasSearchResults = filteredEducation.length > 0 || filteredGames.length > 0;
  const DirectionArrow = direction === 'rtl' ? ArrowLeft : ArrowRight;

  const handleOpenCertificate = () => {
    soundManager.playPop();
    const cert = rewardsService.generateCertificate(
      childName,
      resolveAssetUrl(currentAvatar.image),
      progress.starsCount
    );
    onOpenCertificate(cert);
  };

  const renderCard = (section: HomeCardItem) => (
    <button
      key={section.id}
      type="button"
      onClick={() => {
        soundManager.playPop();
        onNavigate(section.tab);
      }}
      className={`group w-full text-start bg-white ${section.hoverBg} rounded-2xl p-3 sm:p-3.5 border ${section.borderColor} shadow-2xs hover:shadow-sm transition-all duration-150 cursor-pointer flex flex-col h-full active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-amber-500`}
    >
      <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-2.5 bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
        {section.image ? (
          <img
            src={section.image}
            alt={section.title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/80 px-2">
            <span
              dir="rtl"
              className="text-xl sm:text-2xl font-black text-amber-950 text-center leading-tight"
            >
              {section.symbol}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm sm:text-base font-black text-slate-900 group-hover:text-amber-950 transition-colors truncate">
          {section.title}
        </h3>
        <p className="text-xs text-slate-600 font-medium mt-0.5 line-clamp-2 leading-relaxed">
          {section.subtitle}
        </p>
      </div>

      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-amber-800 text-xs font-black">
        <span>{t('enterBtn')}</span>
        <DirectionArrow
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            direction === 'rtl'
              ? 'group-hover:-translate-x-1'
              : 'group-hover:translate-x-1'
          }`}
        />
      </div>
    </button>
  );

  const completedLettersCount = progress.completedLetters.length;
  const totalLettersCount = 28;
  const lettersPercent = Math.min(100, Math.round((completedLettersCount / totalLettersCount) * 100));

  return (
    <div className="w-full space-y-5 pb-6">
      {/* 2. Child Profile / Subscription / Parent Area */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Welcome + Child Profile Card */}
        <div
          onClick={() => {
            soundManager.playPop();
            onNavigate('avatar');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('avatar');
            }
          }}
          className="md:col-span-6 bg-gradient-to-br from-amber-100 via-amber-50 to-orange-100/90 rounded-3xl p-4 sm:p-5 border border-amber-300 shadow-2xs flex items-center justify-between gap-3 cursor-pointer hover:border-amber-400 transition-all group"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 ${currentAvatar.borderColor} bg-white shadow-xs`}
              >
                <img
                  src={resolveAssetUrl(currentAvatar.image)}
                  alt={currentAvatar.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-1 -end-1 w-6 h-6 rounded-full overflow-hidden border-2 border-white bg-amber-100 shadow-xs">
                <img
                  src={STAR_MASCOT_IMAGE}
                  alt="Lumi"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold text-amber-800 truncate">
                {t('heroGreeting')} {childName}
              </p>
              <h1 className="text-lg sm:text-xl font-black text-amber-950 truncate">
                {t('welcomeHero')}
              </h1>
              <p className="text-xs text-amber-900/80 font-medium line-clamp-1 mt-0.5">
                {t('welcomeSubtitle')}
              </p>
            </div>
          </div>

          <span className="shrink-0 hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 group-hover:bg-white text-amber-950 border border-amber-200 text-xs font-black whitespace-nowrap">
            <span>{t('changeAvatarBtn')}</span>
            <DirectionArrow className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Subscription Card */}
        <button
          type="button"
          onClick={() => {
            soundManager.playPop();
            if (isSubscribed) {
              onNavigate('plans');
            } else {
              onOpenPlans();
            }
          }}
          className={`md:col-span-3 text-start rounded-3xl p-4 border shadow-2xs flex items-center justify-between gap-3 cursor-pointer transition-all active:scale-[0.98] ${
            isSubscribed
              ? 'bg-emerald-50 border-emerald-200 hover:border-emerald-400'
              : 'bg-white border-amber-200 hover:border-amber-400'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                isSubscribed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-black text-slate-900 truncate">
                {t('homeSubscriptionTitle')}
              </h2>
              <p className="text-xs text-slate-600 font-medium line-clamp-1">
                {isSubscribed ? t('homeSubscriptionActiveDesc') : t('homeSubscriptionFreeDesc')}
              </p>
            </div>
          </div>
          <DirectionArrow className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        {/* Parent Area Card */}
        <button
          type="button"
          onClick={() => {
            soundManager.playPop();
            onNavigate('parent');
          }}
          className="md:col-span-3 text-start bg-white rounded-3xl p-4 border border-teal-200 hover:border-teal-400 shadow-2xs flex items-center justify-between gap-3 cursor-pointer transition-all active:scale-[0.98]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-black text-slate-900 truncate">
                {t('homeParentAreaTitle')}
              </h2>
              <p className="text-xs text-slate-600 font-medium line-clamp-1">
                {t('homeParentAreaDesc')}
              </p>
            </div>
          </div>
          <DirectionArrow className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </section>

      {/* 3. Search Bar */}
      <section aria-label={t('searchPlaceholder')}>
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full min-h-[46px] ps-11 pe-20 py-2.5 rounded-2xl bg-white border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/70 focus:outline-hidden text-sm font-bold text-slate-900 placeholder:text-slate-400 shadow-2xs transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute end-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('searchClear')}</span>
            </button>
          )}
        </div>
      </section>

      {/* 4. Educational Categories */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h2 className="text-base sm:text-lg font-black text-slate-900">
            {t('exploreCategories')}
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {t('exploreCategoriesHint')}
          </span>
        </div>

        {!hasSearchResults ? (
          <div className="bg-white border border-amber-200 rounded-2xl p-8 text-center">
            <p className="text-sm font-bold text-slate-600">{t('searchNoResults')}</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black cursor-pointer"
            >
              {t('searchClear')}
            </button>
          </div>
        ) : filteredEducation.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {filteredEducation.map(renderCard)}
          </div>
        ) : null}
      </section>

      {/* 5. Continue Learning */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 border border-amber-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {t('homeContinueTitle')}
            </h2>
            <p className="text-xs text-slate-500 font-medium">{t('homeContinueSubtitle')}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop();
              onNavigate('letters');
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>{t('homeResumeBtn')}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-orange-600" />
                {t('homeCompletedLetters')}
              </span>
              <span className="tabular-nums font-black text-slate-900">
                {completedLettersCount} / {totalLettersCount}
              </span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${lettersPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">{t('homeSpellingScore')}</span>
            <span className="text-xl font-black text-blue-700 tabular-nums">
              {progress.spellingScore}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              {t('homeTotalStars')}
            </span>
            <span className="text-xl font-black text-amber-700 tabular-nums">
              {progress.starsCount}
            </span>
          </div>
        </div>
      </section>

      {/* 6. Achievements & Badges */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 border border-amber-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {t('homeAchievementsTitle')}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              {t('homeAchievementsSubtitle')} ·{' '}
              <span className="tabular-nums font-bold text-amber-700">
                {unlockedBadges.length}/{badges.length}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleOpenCertificate}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-amber-600" />
              <span>{t('homeGetCertificate')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playPop();
                onOpenRewards();
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black cursor-pointer transition-colors whitespace-nowrap"
            >
              {t('homeViewAllBadges')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {badges.map((badge) => (
            <button
              key={badge.id}
              type="button"
              onClick={() => {
                soundManager.playPop();
                onOpenRewards();
              }}
              className={`rounded-2xl p-3 border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                badge.unlocked
                  ? 'bg-amber-50/70 border-amber-300 hover:border-amber-400'
                  : 'bg-slate-50 border-slate-200 opacity-65 hover:opacity-85'
              }`}
            >
              <span className="text-2xl leading-none" aria-hidden="true">
                {badge.unlocked ? badge.icon : <Lock className="w-5 h-5 text-slate-400 mx-auto" />}
              </span>
              <span
                dir="rtl"
                className="text-[11px] font-bold text-slate-800 line-clamp-2 leading-tight"
              >
                {badge.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Games & Challenges */}
      {filteredGames.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {t('homeGamesTitle')}
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              {t('homeGamesSubtitle')}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredGames.map(renderCard)}
          </div>
        </section>
      )}

      {/* 8. Settings and Help */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {t('homeSettingsHelpTitle')}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              {t('homeSettingsHelpSubtitle')}
            </p>
          </div>
          <PWAInstallButton variant="banner" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <LanguageSelector variant="card" />

          <button
            type="button"
            onClick={() => {
              soundManager.playPop();
              onNavigate('privacy');
            }}
            className="min-h-[48px] px-3.5 py-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-start flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-black text-slate-900 truncate">
                {t('homeSafetyHelpBtn')}
              </span>
              <span className="block text-[11px] font-medium text-emerald-700 truncate">
                {t('kidSafetyBadge')}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop();
              onOpenNotifications();
            }}
            className="min-h-[48px] px-3.5 py-2.5 rounded-2xl border border-amber-200 bg-white hover:bg-amber-50/60 text-start flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-slate-900 truncate">
                {t('homeNotificationsHelpBtn')}
              </span>
            </div>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop();
              onOpenAuth();
            }}
            className="min-h-[48px] px-3.5 py-2.5 rounded-2xl border border-blue-200 bg-white hover:bg-blue-50/60 text-start flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-black text-slate-900 truncate">
              {t('homeAccountHelpBtn')}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};
