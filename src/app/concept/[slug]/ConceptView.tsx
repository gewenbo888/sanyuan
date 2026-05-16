"use client";

import Link from "next/link";
import { AXIS, type Concept, getConcept } from "@/lib/data/concepts";
import { useLang } from "@/lib/lang";

const axisHex = { zhen: "#22d3ee", shan: "#f5b942", mei: "#f472b6" } as const;

export default function ConceptView({ concept: c }: { concept: Concept }) {
  const { t } = useLang();

  return (
    <main className="pt-28 pb-10">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 starfield" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 20% 30%, ${axisHex.zhen}22, transparent 50%),
                         radial-gradient(circle at 80% 30%, ${axisHex.shan}22, transparent 55%),
                         radial-gradient(circle at 50% 90%, ${axisHex.mei}22, transparent 55%)`,
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 pt-12 pb-16">
          <Link href="/atlas" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-paper transition">
            ← {t({ en: "Atlas", zh: "图谱" })}
          </Link>
          <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            {t(c.groupLabel)}
          </div>
          <h1 className="mt-3 font-display text-6xl md:text-8xl text-paper leading-none">
            <span className="font-han block">{c.subject.zh}</span>
            <span className="block text-bone text-4xl md:text-5xl mt-2">{c.subject.en}</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-paper font-display leading-snug max-w-3xl">
            {t(c.tagline)}
          </p>
          <p className="mt-6 text-bone leading-relaxed text-lg max-w-3xl">
            {t(c.essence)}
          </p>
        </div>
      </section>

      {/* Three pillars */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-6">
          {t({ en: "The Three Pillars", zh: "三柱" })}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {c.pillars.map((p, i) => {
            const color = axisHex[p.axis];
            const meta = AXIS[p.axis];
            return (
              <article
                key={i}
                className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 relative overflow-hidden"
                style={{ borderColor: `${color}33` }}
              >
                <div
                  className="absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
                  style={{ background: color }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color }}>
                      {meta.name.en} · {meta.name.zh}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 16px ${color}` }} />
                  </div>
                  <div className="mt-6 flex items-baseline gap-4">
                    <div className="font-han text-7xl leading-none" style={{ color, fontWeight: 600 }}>{p.glyph}</div>
                    <div>
                      <div className="font-display text-3xl text-paper">{t(p.name)}</div>
                      <div className="font-mono text-xs uppercase tracking-widest text-muted mt-1">{t(p.blurb)}</div>
                    </div>
                  </div>
                  <p className="mt-6 text-bone leading-relaxed">{t(p.detail)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* History */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-6">
          {t({ en: "Evolution", zh: "演变" })}
        </div>
        <h2 className="font-display text-3xl md:text-4xl text-paper mb-10">
          {t({ en: "How this trinity came to be.", zh: "此三元如何成形。" })}
        </h2>
        <ol className="relative border-l border-white/10 pl-8 space-y-10">
          {c.history.map((m, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-paper" />
              <div className="font-mono text-xs uppercase tracking-widest text-muted">{m.era}</div>
              <h3 className="font-display text-2xl text-paper mt-1">{t(m.title)}</h3>
              <p className="mt-2 text-bone leading-relaxed">{t(m.body)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Applications + Future split */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            {t({ en: "Practical Applications", zh: "实践应用" })}
          </div>
          <h3 className="font-display text-2xl text-paper mb-6">
            {t({ en: "How to use this lens today.", zh: "今日如何使用此视角。" })}
          </h3>
          <ul className="space-y-4">
            {c.applications.map((a, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-mono text-xs text-zhen mt-1.5">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-bone leading-relaxed">{t(a)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            {t({ en: "Future Trends", zh: "未来趋势" })}
          </div>
          <h3 className="font-display text-2xl text-paper mb-6">
            {t({ en: "Where this trinity is heading.", zh: "此三元的去向。" })}
          </h3>
          <ul className="space-y-4">
            {c.future.map((a, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-mono text-xs text-mei mt-1.5">→</span>
                <span className="text-bone leading-relaxed">{t(a)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-6">
          {t({ en: "Related Triads", zh: "相关三元" })}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {c.related.map((slug) => {
            const r = getConcept(slug);
            if (!r) return null;
            return (
              <Link
                key={slug}
                href={`/concept/${r.slug}`}
                className="cell rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/30"
              >
                <div className="font-han text-4xl text-paper">{r.glyph}</div>
                <div className="mt-3 font-display text-xl text-paper">{t(r.subject)}</div>
                <p className="mt-2 text-sm text-bone leading-snug">{t(r.tagline)}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
