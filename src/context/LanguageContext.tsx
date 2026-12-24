import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Language,
  LanguageOption,
  LANGUAGE_OPTIONS,
  Translations,
  translations,
} from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  direction: 'rtl' | 'ltr';
  languages: LanguageOption[];
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: keyof Translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LOCAL_STORAGE_LANG_KEY = 'lumi_app_language';

function isValidLanguage(value: string | null): value is Language {
  return Boolean(value && LANGUAGE_OPTIONS.some((opt) => opt.code === value));
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_LANG_KEY);
    if (isValidLanguage(saved)) {
      return saved;
    }
  } catch {
    // Ignore localStorage access errors
  }
  return 'ar';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const direction: 'rtl' | 'ltr' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.dir = direction;
    }
    try {
      localStorage.setItem(LOCAL_STORAGE_LANG_KEY, language);
    } catch {
      // Ignore localStorage write errors
    }
  }, [language, direction]);

  const setLanguage = useCallback((lang: Language) => {
    if (isValidLanguage(lang)) {
      setLanguageState(lang);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const idx = LANGUAGE_OPTIONS.findIndex((o) => o.code === prev);
      const next = LANGUAGE_OPTIONS[(idx + 1) % LANGUAGE_OPTIONS.length];
      return next.code;
    });
  }, []);

  const t = useCallback(
    (key: keyof Translations): string => {
      return translations[language]?.[key] ?? translations.en[key] ?? translations.ar[key] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction,
        languages: LANGUAGE_OPTIONS,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
