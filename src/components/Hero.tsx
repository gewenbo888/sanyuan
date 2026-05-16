"use client";

import { useLang } from "@/lib/lang";
import TrinityWheel from "./TrinityWheel";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 starfield" />
      <div className="absolute inset-0 gradient-trinity-soft opacity-60" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-40 md:pb-28 grid md:grid-cols-2 gap-10 items-center">
        <div className="fade-up">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-5">
            {t({ en: "The Triadic Atlas", zh: "三元图谱" })}
          </div>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-paper">
            <span className="font-han block">三元</span>
            <span className="block text-bone">Sanyuan</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-bone font-display leading-snug max-w-xl">
            {t({
              en: "Every domain — from the universe to GPT — folds into three. Truth · Goodness · Beauty.",
              zh: "从宇宙到 GPT，万物皆可三分。真 · 善 · 美。",
            })}
          </p>
          <p className="mt-5 text-base text-muted max-w-lg leading-relaxed">
            {t({
              en: "An atlas of seventeen triads. Each row a domain. Each domain mapped onto the oldest grammar of meaning.",
              zh: "十七个三元的图谱。每一行是一个领域，每个领域映照于意义最古老的语法。",
            })}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#atlas" className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-paper hover:border-zhen hover:bg-zhen/10 transition">
              {t({ en: "Enter the Atlas", zh: "进入图谱" })}
              <span className="group-hover:translate-x-1 transition">→</span>
            </a>
            <a href="/theory" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-bone hover:border-white/30 hover:text-paper transition">
              {t({ en: "Read the Theory", zh: "阅读理论" })}
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-zhen/10 blur-3xl"></div>
            <div className="absolute -inset-10 rounded-full bg-mei/10 blur-3xl"></div>
            <TrinityWheel size={400} />
          </div>
        </div>
      </div>
    </section>
  );
}
