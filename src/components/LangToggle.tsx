"use client";

import { useLang } from "@/lib/lang";

export default function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      className="font-mono text-xs uppercase tracking-widest text-bone hover:text-paper transition border border-white/15 rounded-full px-3 py-1.5 hover:border-white/40"
      aria-label="Toggle language"
    >
      {compact ? (lang === "en" ? "中" : "EN") : (lang === "en" ? "EN · 中" : "中 · EN")}
    </button>
  );
}
