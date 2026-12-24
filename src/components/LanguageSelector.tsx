import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soundManager } from '../utils/audio';

interface LanguageSelectorProps {
  variant?: 'header' | 'card';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'header',
  className = '',
}) => {
  const { language, languages, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (code: typeof language) => {
    soundManager.playPop();
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={() => {
            soundManager.playPop();
            setIsOpen((prev) => !prev);
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          title={t('selectLanguage')}
          className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 ${
            isOpen
              ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
              : 'bg-amber-50/80 hover:bg-amber-100 border-amber-200 text-amber-950'
          }`}
        >
          <Globe className={`w-4 h-4 shrink-0 ${isOpen ? 'text-white' : 'text-amber-600'}`} />
          <span className="hidden md:inline">{currentLang.flag}</span>
          <span className="hidden xl:inline">{t('languageBtn')}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            soundManager.playPop();
            setIsOpen((prev) => !prev);
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className="w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border border-amber-200 bg-white hover:bg-amber-50/60 text-start flex items-center justify-between gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-black text-slate-900 truncate">
                {t('homeLanguageHelpBtn')}
              </span>
              <span className="block text-[11px] font-bold text-slate-500 truncate">
                {currentLang.flag} {currentLang.name}
              </span>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      )}

      {isOpen && (
        <div
          role="listbox"
          aria-label={t('selectLanguage')}
          className={`z-50 mt-2 w-56 rounded-2xl bg-white border border-amber-200 shadow-xl p-1.5 space-y-0.5 ${
            variant === 'header'
              ? 'absolute end-0 top-full'
              : 'absolute bottom-full mb-2 start-0'
          }`}
        >
          <div className="px-2.5 py-1.5 text-[11px] font-bold text-slate-500 border-b border-slate-100 mb-1">
            {t('selectLanguage')}
          </div>
          {languages.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(lang.code)}
                className={`w-full min-h-[40px] px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100 text-amber-950 font-black'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="text-base leading-none shrink-0" aria-hidden="true">
                    {lang.flag}
                  </span>
                  <span className="truncate">{lang.name}</span>
                </span>
                {isSelected && <Check className="w-4 h-4 text-amber-700 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
