"use client";

import Link from "next/link";
import { useState } from "react";
import { CONCEPTS, GROUPS, type Concept } from "@/lib/data/concepts";
import { useLang } from "@/lib/lang";

const axisHex = { zhen: "#22d3ee", shan: "#f5b942", mei: "#f472b6" } as const;

function Cell({ c, t }: { c: Concept; t: ReturnType<typeof useLang>["t"] }) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href={`/concept/${c.slug}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="cell relative block rounded-2xl border border-white/10 bg-white/[0.02] p-5 overflow-hidden hover:border-white/30 hover:bg-white/[0.04]"
    >
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${axisHex.zhen}22, transparent 60%),
                       radial-gradient(circle at 70% 30%, ${axisHex.shan}22, transparent 60%),
                       radial-gradient(circle at 50% 80%, ${axisHex.mei}22, transparent 60%)`,
          opacity: hover ? 1 : 0,
        }}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="font-han text-5xl md:text-6xl text-paper leading-none" style={{ fontWeight: 500 }}>
            {c.glyph}
          </div>
          <div className="mt-3">
            <div className="font-display text-lg text-paper leading-tight">{t(c.subject)}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted mt-1">
              {t(c.groupLabel)}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 mt-1">
          <span className="h-2 w-2 rounded-full" style={{ background: axisHex.zhen }}></span>
          <span className="h-2 w-2 rounded-full" style={{ background: axisHex.shan }}></span>
          <span className="h-2 w-2 rounded-full" style={{ background: axisHex.mei }}></span>
        </div>
      </div>
      <div className="relative mt-5 space-y-1.5">
        {c.pillars.map((p, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: axisHex[p.axis] }}></span>
            <span className="text-bone truncate" style={{ color: hover ? axisHex[p.axis] : undefined }}>
              {t(p.name)}
            </span>
          </div>
        ))}
      </div>
      <div className="relative mt-4 font-mono text-[10px] uppercase tracking-widest text-muted">
        {c.slug}
      </div>
    </Link>
  );
}

export default function AtlasGrid({ filter }: { filter?: Concept["group"] }) {
  const { t } = useLang();
  const visibleGroups = filter ? GROUPS.filter((g) => g.id === filter) : GROUPS;
  return (
    <div className="space-y-16">
      {visibleGroups.map((group) => {
        const items = CONCEPTS.filter((c) => c.group === group.id);
        if (items.length === 0) return null;
        return (
          <section key={group.id}>
            <div className="flex items-baseline gap-4 mb-6">
              <h3 className="font-display text-2xl text-paper">
                <span className="font-han">{group.label.zh}</span>
                <span className="text-muted text-base ml-3">{group.label.en}</span>
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {t(group.tone)}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {items.map((c) => (
                <Cell key={c.slug} c={c} t={t} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
