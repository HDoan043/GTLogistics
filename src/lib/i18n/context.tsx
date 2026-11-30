"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Locale, Dictionary, getDictionary } from "./index";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function formatDisplayDate(dateInput: Date | string, locale: Locale): string {
  const parsed =
    dateInput instanceof Date
      ? dateInput
      : new Date(/^\d{4}-\d{2}-\d{2}$/.test(dateInput) ? `${dateInput}T00:00:00Z` : dateInput);
  if (Number.isNaN(parsed.getTime())) return String(dateInput);
  const tag = locale === "zh" ? "zh-CN" : locale === "en" ? "en-US" : "vi-VN";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(parsed);
}

export function LanguageProvider({
  children,
  initialLocale = "vi",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const router = useRouter();

  useEffect(() => {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang === "vi" || urlLang === "en" || urlLang === "zh") {
        if (urlLang !== locale) {
          setLocaleState(urlLang);
          document.cookie = `NEXT_LOCALE=${urlLang}; path=/; max-age=31536000; SameSite=Lax`;
          document.documentElement.lang = urlLang;
          router.refresh();
        } else {
          document.documentElement.lang = urlLang;
        }
        return;
      }

      const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]*)/);
      if (match && (match[1] === "vi" || match[1] === "en" || match[1] === "zh")) {
        setLocaleState(match[1] as Locale);
        document.documentElement.lang = match[1];
      } else {
        document.documentElement.lang = initialLocale;
      }
    } catch {
      // Ignore storage/browser access errors
    }
  }, [initialLocale, locale, router]);

  const setLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;
    setLocaleState(newLocale);
    try {
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = newLocale;
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", newLocale);
        window.history.replaceState(null, "", url.toString());
      }
    } catch {
      // Ignore storage access errors
    }
    router.refresh();
  };

  const t = getDictionary(locale);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
