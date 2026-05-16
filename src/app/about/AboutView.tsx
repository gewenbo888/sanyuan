"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";

export default function AboutView() {
  const { t } = useLang();
  return (
    <main className="pt-28 pb-10">
      <article className="max-w-3xl mx-auto px-6 py-16 prose-cosmos space-y-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            {t({ en: "About", zh: "关于" })}
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-paper leading-tight">
            {t({ en: "About the atlas.", zh: "关于本图谱。" })}
          </h1>
        </div>

        <section>
          <h2 className="font-display text-2xl">{t({ en: "Origin", zh: "缘起" })}</h2>
          <p>
            {t({
              en: "This atlas began as a single hand-written table by Gewenbo — a list of domains, each mapped to a trinity, all of them anchored to the oldest three: Truth, Goodness, Beauty. The table refused to stop growing. Eventually it deserved a room of its own.",
              zh: "本图谱始于葛文博手书的一张表——一份领域清单，每行皆有一个三元，皆系于最古老的三者：真、善、美。表格不肯停止生长，终须为它建一间屋。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">{t({ en: "What it is", zh: "本图谱是什么" })}</h2>
          <p>
            {t({
              en: "Not a theory of everything. Not a religion. A translation table — a way of reading complex domains by their three pillars. Use it to evaluate a country, a company, a life, or a model. Ask: where is the truth? Where is the goodness? Where is the beauty?",
              zh: "非万有理论。非宗教。乃翻译表——以三柱阅读复杂领域之法。以之评估国家、公司、人生、模型。问：真何在？善何在？美何在？",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">{t({ en: "Influences", zh: "渊源" })}</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>{t({ en: "Plato, Symposium and Republic — the three Forms.", zh: "柏拉图《会饮》《理想国》——三相。" })}</li>
            <li>{t({ en: "Kant's three Critiques — pure reason, practical reason, judgment.", zh: "康德三大批判——纯粹理性、实践理性、判断力。" })}</li>
            <li>{t({ en: "Laozi, Daodejing — the three treasures and the way of three.", zh: "老子《道德经》——三宝与三的道理。" })}</li>
            <li>{t({ en: "The French Revolution — liberty, equality, fraternity.", zh: "法国大革命——自由、平等、博爱。" })}</li>
            <li>{t({ en: "Shannon and Weiner — information as a peer of matter and energy.", zh: "香农与维纳——信息与物质、能量并列。" })}</li>
            <li>{t({ en: "Vaswani et al., 2017 — the Q-K-V trinity of attention.", zh: "Vaswani 等，2017——注意力的 Q-K-V 三元。" })}</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">{t({ en: "The Psyverse", zh: "Psyverse" })}</h2>
          <p>
            {t({
              en: "Sanyuan is part of the Psyverse — a portfolio of small, ambitious sites by Gewenbo exploring frontier ideas in AI, philosophy, civilization, and economics.",
              zh: "三元是 Psyverse 的一部分——葛文博的小而野心之站点群，探索 AI、哲学、文明、经济的前沿。",
            })}{" "}
            <a href="https://psyverse.fun" target="_blank" rel="noopener">psyverse.fun</a>.
          </p>
        </section>

        <section className="not-prose">
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-paper hover:bg-white/5 transition">
              ← {t({ en: "Home", zh: "首页" })}
            </Link>
            <Link href="/atlas" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-bone hover:border-white/30 hover:text-paper transition">
              {t({ en: "The Atlas", zh: "图谱" })}
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
