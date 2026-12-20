import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { translations } from '../i18n/translations.ts';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  detectPathnameLanguage,
  withLocalePrefix,
  type Language,
} from '../utils/localeUtils.ts';
import {
  ZH_CONTENT_LOADED_EVENT,
  ensureAllCoreZhDatasets,
} from '../services/zhContentService.ts';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
  tx: <T>(variants: { vi: T; en: T; zh?: T }) => T;
  isEn: boolean;
  isVi: boolean;
  isZh: boolean;
  zhContentRev: number;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function resolveKey(obj: unknown, keys: string[]): string | undefined {
  let current: unknown = obj;
  for (const k of keys) {
    if (current && typeof current === 'object' && k in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[k];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return detectPathnameLanguage(window.location.pathname);
    }
    return DEFAULT_LANGUAGE;
  });

  const setLanguage = (lang: Language) => {
    const target: Language = lang === 'en' ? 'en' : lang === 'zh' ? 'zh' : 'vi';
    setLanguageState(target);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, target);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.lang = target === 'zh' ? 'zh-CN' : target;
      const currentPathLang = detectPathnameLanguage(window.location.pathname);
      if (target !== currentPathLang) {
        const nextUrl = `${withLocalePrefix(window.location.pathname, target)}${window.location.search}${window.location.hash}`;
        window.location.assign(nextUrl);
      }
    }
  };

  const [zhContentRev, setZhContentRev] = useState(0);

  const toggleLanguage = () => {
    const next: Language = language === 'vi' ? 'en' : language === 'en' ? 'zh' : 'vi';
    setLanguage(next);
  };

  // Đồng bộ thuộc tính lang của thẻ <html> và tải lazy dữ liệu tiếng Trung khi cần
  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    if (language === 'zh') {
      ensureAllCoreZhDatasets();
    }
  }, [language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let batchTimer: number | null = null;
    const handleLoaded = () => {
      if (batchTimer !== null) return;
      batchTimer = window.setTimeout(() => {
        batchTimer = null;
        setZhContentRev((r) => r + 1);
      }, 40);
    };
    window.addEventListener(ZH_CONTENT_LOADED_EVENT, handleLoaded);
    return () => {
      if (batchTimer !== null) window.clearTimeout(batchTimer);
      window.removeEventListener(ZH_CONTENT_LOADED_EVENT, handleLoaded);
    };
  }, []);

  // Hàm dịch theo đường dẫn key tuân thủ Language Purity Matrix:
  // - en: chỉ tiếng Anh (KHÔNG fallback về vi/zh)
  // - zh: tiếng Trung Giản thể, thiếu thì fallback sang tiếng Anh (KHÔNG fallback về vi)
  // - vi: tiếng Việt, thiếu thì fallback sang tiếng Anh (KHÔNG fallback về zh)
  const t = (key: string, fallback?: string): string => {
    const keys = key.split('.');
    const currentVi = resolveKey(translations.vi, keys);
    const currentEn = resolveKey(translations.en, keys);
    const currentZh = resolveKey(translations.zh, keys);

    if (language === 'en') {
      if (currentEn !== undefined) return currentEn;
      return fallback || '';
    }

    if (language === 'zh') {
      if (currentZh !== undefined) return currentZh;
      if (currentEn !== undefined) return currentEn;
      return fallback || '';
    }

    if (currentVi !== undefined) return currentVi;
    if (currentEn !== undefined) return currentEn;
    return fallback || key;
  };

  // Helper nội tuyến 3 ngôn ngữ (zh -> en; en -> en; vi -> vi)
  const tx = <T,>(variants: { vi: T; en: T; zh?: T }): T => {
    if (language === 'zh') return variants.zh ?? variants.en;
    if (language === 'en') return variants.en;
    return variants.vi;
  };

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      tx,
      // True cho cả /en và /zh để các biểu thức 2 nhánh `isEn ? EN : VI` hiện tiếng Anh thay vì rò rỉ tiếng Việt trên /zh.
      isEn: language !== 'vi',
      isVi: language === 'vi',
      isZh: language === 'zh',
      zhContentRev,
    }),
    [language, zhContentRev],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
