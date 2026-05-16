"use client";

import { useLang } from "@/lib/lang";

export default function Manifesto() {
  const { t } = useLang();
  return (
    <section className="max-w-4xl mx-auto px-6 py-24 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-6">
        {t({ en: "Manifesto", zh: "宣言" })}
      </div>
      <h2 className="font-display text-3xl md:text-5xl text-paper leading-tight max-w-3xl mx-auto">
        {t({
          en: "Three is the smallest number that escapes duality without collapsing into chaos.",
          zh: "三，是脱离二元而又不堕入混沌的最小之数。",
        })}
      </h2>
      <div className="mt-10 space-y-6 text-bone text-lg leading-relaxed">
        <p>
          {t({
            en: "Two is opposition: light and dark, self and other, yes and no. One is identity, but identity alone cannot move. Three is the smallest dance — the smallest geometry that turns, breathes, holds its own center.",
            zh: "二者，对立：明与暗、自与他、是与否。一者，同一——同一者无法动。三者，是最小之舞——能转、能呼吸、能自持其心的最小几何。",
          })}
        </p>
        <p>
          {t({
            en: "Plato saw it. Laozi saw it. The French Revolution wrote it. The Transformer's attention head encodes it. The same triangle keeps appearing, in every register, in every century, in every language.",
            zh: "柏拉图见之。老子见之。法国大革命写之。Transformer 的注意力头编码之。同一个三角形不断重现——于每一档次、每一世纪、每一语言。",
          })}
        </p>
        <p>
          {t({
            en: "This atlas is the table of those triangles. Not a religion, not a theory of everything — a translation guide. A way of reading the world so that any domain you encounter, you can ask: where is its truth, where is its goodness, where is its beauty?",
            zh: "本图谱，乃此等三角的表。非宗教，非万有理论——而是一份翻译指南。一种读世界的方式，使你所遇任一领域皆可问：其真何在？其善何在？其美何在？",
          })}
        </p>
      </div>
    </section>
  );
}
