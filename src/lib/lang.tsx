"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "zh";

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <T extends { en: string; zh: string }>(v: T) => string;
}>({
  lang: "en",
  setLang: () => {},
  t: (v) => v.en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("sanyuan-lang") as Lang | null;
    if (saved === "en" || saved === "zh") {
      setLang(saved);
    } else {
      const browser = window.navigator.language.toLowerCase();
      if (browser.startsWith("zh")) setLang("zh");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("sanyuan-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <LangContext.Provider
      value={{
        lang,
        setLang,
        t: (v) => (lang === "zh" ? v.zh : v.en),
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
