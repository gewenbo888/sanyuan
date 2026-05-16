"use client";

import { useLang } from "@/lib/lang";
import { CONCEPTS, AXIS } from "@/lib/data/concepts";

const axes = ["zhen", "shan", "mei"] as const;

const axisDescription = {
  zhen: {
    en: "What is the case. The axis along which propositions are tested and reality refuses our wishes.",
    zh: "如其所是。命题在此被检验，现实在此拒绝我们的愿望。",
  },
  shan: {
    en: "What ought to be. The axis where free will discovers responsibility and societies discover one another.",
    zh: "其当所然。自由意志在此发现责任，社会在此发现彼此。",
  },
  mei: {
    en: "What sings. The axis of resonance — symmetry, rhythm, elegance, the gasp at a proof.",
    zh: "动人之声。共鸣之轴——对称、节奏、雅致、证明面前的一声叹息。",
  },
};

export default function AxisColumns() {
  const { t } = useLang();
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="max-w-3xl mb-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
          {t({ en: "The Three Axes", zh: "三轴" })}
        </div>
        <h2 className="font-display text-4xl md:text-5xl text-paper leading-tight">
          {t({
            en: "Read the atlas down a column.",
            zh: "沿一列阅读图谱。",
          })}
        </h2>
        <p className="mt-4 text-bone text-lg leading-relaxed">
          {t({
            en: "Each row is one domain; each column is one of the three eternal axes. Read down a column and you see the same axis instantiating itself across every scale of being.",
            zh: "每一行是一个领域；每一列是三轴之一。沿一列读，你将见同一轴在每一存在尺度上自我实现。",
          })}
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {axes.map((axis) => {
          const meta = AXIS[axis];
          return (
            <div key={axis} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <div className="font-han text-5xl" style={{ color: meta.color, fontWeight: 600 }}>
                    {meta.name.zh}
                  </div>
                  <div className="font-display text-xl text-paper mt-1">{meta.name.en}</div>
                </div>
                <div className="h-3 w-3 rounded-full" style={{ background: meta.color, boxShadow: `0 0 24px ${meta.color}` }}></div>
              </div>
              <p className="text-bone leading-relaxed text-sm mb-5">
                {t(axisDescription[axis])}
              </p>
              <div className="space-y-2 max-h-80 overflow-auto pr-2">
                {CONCEPTS.map((c) => {
                  const pillar = c.pillars.find((p) => p.axis === axis)!;
                  return (
                    <a
                      key={c.slug}
                      href={`/concept/${c.slug}`}
                      className="flex items-baseline justify-between gap-3 py-1.5 border-b border-white/5 hover:border-white/20 transition group"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted w-28 truncate">
                        {t(c.subject)}
                      </span>
                      <span className="text-sm text-bone group-hover:text-paper transition truncate" style={{ color: meta.color }}>
                        {t(pillar.name)}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
