"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import LangToggle from "./LangToggle";

export default function Nav() {
  const { t } = useLang();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-cosmos/50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative h-6 w-6">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-zhen"></span>
            <span className="absolute bottom-0 left-0 h-2 w-2 rounded-full bg-shan"></span>
            <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-mei"></span>
          </span>
          <span className="font-display text-xl text-paper group-hover:text-zhen transition">
            <span className="font-han">三元</span> · Sanyuan
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/atlas" className="font-mono text-xs uppercase tracking-widest text-bone hover:text-paper transition">
            {t({ en: "Atlas", zh: "图谱" })}
          </Link>
          <Link href="/theory" className="font-mono text-xs uppercase tracking-widest text-bone hover:text-paper transition">
            {t({ en: "Theory", zh: "理论" })}
          </Link>
          <Link href="/wheel" className="font-mono text-xs uppercase tracking-widest text-bone hover:text-paper transition hidden md:inline">
            {t({ en: "Wheel", zh: "三元轮" })}
          </Link>
          <LangToggle />
        </div>
      </div>
    </nav>
  );
}
