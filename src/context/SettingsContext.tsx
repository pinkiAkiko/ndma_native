import React, { createContext, useCallback, useContext, useState } from 'react';
import type { AppSettings, FontSize, Language } from '@/types/common';
import { en } from '@/i18n/en';
import { hi } from '@/i18n/hi';
import type { Translations } from '@/i18n/en';

interface SettingsContextValue {
  settings: AppSettings;
  t: Translations;
  setLanguage: (lang: Language) => void;
  setFontSize: (size: FontSize) => void;
}

const DEFAULT_SETTINGS: AppSettings = { language: 'en', fontSize: 'normal' };

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const t: Translations = settings.language === 'hi' ? hi : en;

  const setLanguage = useCallback((language: Language) => {
    setSettings(prev => ({ ...prev, language }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSize) => {
    setSettings(prev => ({ ...prev, fontSize }));
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, t, setLanguage, setFontSize }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useAppSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useAppSettings must be used inside <SettingsProvider>');
  return ctx;
}
