// src/context/LanguageContext.tsx
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { translations, LanguageDefinition } from "../translations";

export type SupportedLanguage = "ar" | "en" | "de";

interface LanguageContextProps {
  currentLanguage: SupportedLanguage;
  setCurrentLanguage: (lang: SupportedLanguage) => void;
  t: LanguageDefinition; // The translations for the current language
}

const defaultLanguage: SupportedLanguage = "ar";

const LanguageContext = createContext<LanguageContextProps>({
  currentLanguage: defaultLanguage,
  setCurrentLanguage: () => {},
  t: translations[defaultLanguage],
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [currentLanguage, setCurrentLanguage] =
    useState<SupportedLanguage>(defaultLanguage);

  // Keep <html> lang and dir updated
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  }, [currentLanguage]);

  const value: LanguageContextProps = {
    currentLanguage,
    setCurrentLanguage,
    t: translations[currentLanguage],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
