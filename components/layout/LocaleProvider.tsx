"use client";

import { createContext, useContext, useEffect, useState } from "react";

/** Countries are the headquarters countries and English is the only language until more are confirmed. */
export const countries = ["United States", "United Kingdom", "India", "South Africa"];
export const languages = ["English"];

const STORAGE_KEY = "zoiko-m-country";

const LocaleContext = createContext({
  country: countries[0],
  language: languages[0],
  setCountry: (_country: string) => {},
  setLanguage: (_language: string) => {},
});

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState(countries[0]);
  const [language, setLanguage] = useState(languages[0]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && countries.includes(saved)) setCountryState(saved);
    } catch {
      // Storage can be blocked; the default country still works.
    }
  }, []);

  const setCountry = (next: string) => {
    setCountryState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Same as above: the choice just isn't remembered.
    }
  };

  return <LocaleContext value={{ country, language, setCountry, setLanguage }}>{children}</LocaleContext>;
}
