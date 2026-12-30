"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-32 border-t border-white/5 px-6 py-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-bone">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative h-5 w-5">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-zhen"></span>
              <span className="absolute bottom-0 left-0 h-1.5 w-1.5 rounded-full bg-shan"></span>
              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-mei"></span>
            </span>
            <span className="font-display text-lg text-paper">
              <span className="font-han">三元</span> · Sanyuan
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed max-w-sm">
            {t({
              en: "An atlas of triads. Every domain has three pillars that map to Truth, Goodness, and Beauty.",
              zh: "三元图谱。每个领域皆有其三柱，映照真、善、美。",
            })}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted mb-3">
            {t({ en: "Explore", zh: "探索" })}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/atlas" className="hover:text-paper transition">{t({ en: "The Atlas", zh: "图谱" })}</Link></li>
            <li><Link href="/theory" className="hover:text-paper transition">{t({ en: "Theory", zh: "理论" })}</Link></li>
            <li><Link href="/wheel" className="hover:text-paper transition">{t({ en: "Trinity Wheel", zh: "三元轮" })}</Link></li>
            <li><Link href="/about" className="hover:text-paper transition">{t({ en: "About", zh: "关于" })}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted mb-3">
            {t({ en: "Network", zh: "网络" })}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><a href="https://psyverse.fun/pay?src=sanyuan&sku=master" target="_blank" rel="noopener noreferrer" className="text-shan hover:opacity-80 transition">{t({ en: "Reality Sovereignty ($29/$49)", zh: "《现实主权》(¥99/¥199)" })}</a></li>
            <li><a href="https://psyverse.fun/pay?src=sanyuan&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="text-zhen hover:opacity-80 transition">{t({ en: "$9 Top-5 Starter Pack", zh: "$9 核心 5 件套体验版" })}</a></li>
            <li><a href="https://psyverse.fun/pay?src=sanyuan&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="text-zhen hover:opacity-80 transition">{t({ en: "106 AI Kits ($59 Bundle)", zh: "106 套 AI 源码 ($59)" })}</a></li>
            <li><a href="https://sovereign-ai.psyverse.fun/?src=sanyuan" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition">{t({ en: "108 Live x402 APIs", zh: "108 款在线 x402 工具" })}</a></li>
            <li><a href="https://ai-for-money.psyverse.fun/?src=sanyuan" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition">{t({ en: "AI for Money", zh: "AI 搞钱配方库" })}</a></li>
            <li><a href="https://psyverse.fun/payment?src=sanyuan" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition">{t({ en: "Direct Payment", zh: "统一收款通道" })}</a></li>
            <li><a href="https://psyverse.fun" target="_blank" rel="noopener" className="hover:text-paper transition">Psyverse</a></li>
            <li><a href="https://psyverse.fun/atlas.html" target="_blank" rel="noopener" className="hover:text-paper transition">{t({ en: "Atlas of Sites", zh: "站点图谱" })}</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 text-xs font-mono text-muted flex justify-between">
        <span>© 2026 Gewenbo</span>
        <span><span className="text-zhen">真</span> · <span className="text-shan">善</span> · <span className="text-mei">美</span></span>
      </div>
    </footer>
  );
}
