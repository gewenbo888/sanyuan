"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CONCEPTS, type Concept } from "@/lib/data/concepts";
import { useLang } from "@/lib/lang";

const axisHex = { zhen: "#22d3ee", shan: "#f5b942", mei: "#f472b6" } as const;

export default function WheelView() {
  const { t } = useLang();
  const [selected, setSelected] = useState<Concept>(CONCEPTS[0]);

  const W = 760;
  const H = 760;
  const cx = W / 2;
  const cy = H / 2;
  const ringR = 270;

  const positions = useMemo(() => {
    return CONCEPTS.map((c, i) => {
      const angle = (i / CONCEPTS.length) * 2 * Math.PI - Math.PI / 2;
      return {
        c,
        x: cx + ringR * Math.cos(angle),
        y: cy + ringR * Math.sin(angle),
        angle,
      };
    });
  }, []);

  return (
    <main className="pt-28 pb-10">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-3xl mb-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            {t({ en: "The Trinity Wheel", zh: "三元轮" })}
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-paper leading-tight">
            {t({
              en: "Seventeen domains orbiting one center.",
              zh: "十七领域，绕同一中心而转。",
            })}
          </h1>
          <p className="mt-4 text-bone text-lg leading-relaxed">
            {t({
              en: "Hover the ring. Each node is a domain; each node is a triad. Click to read it.",
              zh: "悬停于环。每节点是一领域，亦是一三元。点击以阅读。",
            })}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <div className="absolute inset-0 starfield opacity-60" />
            <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full h-auto">
              {/* Rings */}
              <circle cx={cx} cy={cy} r={ringR} fill="none" stroke="rgba(255,255,255,0.06)" />
              <circle cx={cx} cy={cy} r={ringR - 80} fill="none" stroke="rgba(255,255,255,0.04)" />

              {/* Center trinity */}
              {[
                { x: cx, y: cy - 50, color: axisHex.zhen, glyph: "真" },
                { x: cx - 45, y: cy + 30, color: axisHex.shan, glyph: "善" },
                { x: cx + 45, y: cy + 30, color: axisHex.mei,  glyph: "美" },
              ].map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="38" fill={p.color} fillOpacity="0.16" />
                  <circle cx={p.x} cy={p.y} r="22" fill={p.color} fillOpacity="0.7" />
                  <text x={p.x} y={p.y + 8} textAnchor="middle" fontSize="22" fill="#06050d" className="font-han" style={{ fontWeight: 700 }}>{p.glyph}</text>
                </g>
              ))}

              {/* Connections from selected node to its pillars (color spokes) */}
              {selected && positions
                .filter((p) => p.c.slug === selected.slug)
                .map((p) => (
                  <g key="sel-spokes">
                    {selected.pillars.map((pl, i) => {
                      const target = i === 0 ? { x: cx, y: cy - 50 } : i === 1 ? { x: cx - 45, y: cy + 30 } : { x: cx + 45, y: cy + 30 };
                      return (
                        <line
                          key={i}
                          x1={p.x}
                          y1={p.y}
                          x2={target.x}
                          y2={target.y}
                          stroke={axisHex[pl.axis]}
                          strokeOpacity="0.6"
                          strokeWidth="1.4"
                        />
                      );
                    })}
                  </g>
                ))}

              {/* Concept nodes around ring */}
              {positions.map(({ c, x, y, angle }) => {
                const isSel = c.slug === selected?.slug;
                const labelX = cx + (ringR + 38) * Math.cos(angle);
                const labelY = cy + (ringR + 38) * Math.sin(angle);
                const textAnchor = Math.cos(angle) > 0.2 ? "start" : Math.cos(angle) < -0.2 ? "end" : "middle";
                return (
                  <g
                    key={c.slug}
                    onMouseEnter={() => setSelected(c)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSel ? 30 : 22}
                      fill={isSel ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.04)"}
                      stroke={isSel ? "#f7f5ed" : "rgba(255,255,255,0.2)"}
                      strokeWidth={isSel ? 1.5 : 1}
                    />
                    <text x={x} y={y + 9} textAnchor="middle" fontSize={isSel ? 22 : 18} fill="#f7f5ed" className="font-han" style={{ fontWeight: 500 }}>
                      {c.glyph}
                    </text>
                    <text
                      x={labelX}
                      y={labelY + 4}
                      textAnchor={textAnchor}
                      fontSize="11"
                      fill={isSel ? "#f7f5ed" : "rgba(255,255,255,0.45)"}
                      className="font-mono uppercase tracking-widest"
                      style={{ transition: "fill 0.3s" }}
                    >
                      {t(c.subject)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sidebar */}
          {selected && (
            <aside className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sticky top-24">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {t(selected.groupLabel)}
              </div>
              <h2 className="mt-2 font-display text-3xl text-paper leading-tight">
                <span className="font-han block">{selected.subject.zh}</span>
                <span className="block text-bone text-xl">{selected.subject.en}</span>
              </h2>
              <p className="mt-4 text-bone text-sm leading-relaxed">{t(selected.tagline)}</p>
              <div className="mt-5 space-y-3">
                {selected.pillars.map((p, i) => (
                  <div key={i} className="flex items-baseline gap-3">
                    <span className="h-2 w-2 rounded-full mt-1.5 shrink-0" style={{ background: axisHex[p.axis] }} />
                    <div className="text-sm">
                      <div className="text-paper" style={{ color: axisHex[p.axis] }}>{t(p.name)}</div>
                      <div className="text-muted text-xs mt-0.5">{t(p.blurb)}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href={`/concept/${selected.slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-paper hover:bg-white/5 transition"
              >
                {t({ en: "Read the full entry", zh: "阅读全文" })} →
              </Link>
            </aside>
          )}
        </div>
      </section>
    </main>
  );
}
