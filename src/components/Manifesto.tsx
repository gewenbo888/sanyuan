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

      <div className="mt-20 border-t border-paper/15 pt-14 text-left">
        <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-zhen mb-2">
          {t({ en: "SOVEREIGN INFRASTRUCTURE · BUILDER EDITION", zh: "现实主权基础设施 · 创造者实战套件" })}
        </div>
        <h3 className="font-display text-2xl md:text-4xl text-paper leading-tight">
          {t({
            en: "Turn triadic insight into sovereign cashflow.",
            zh: "把三元洞察，落成零抽成的个人数字基础设施。",
          })}
        </h3>
        <p className="mt-3 text-sm md:text-base text-bone leading-relaxed max-w-3xl">
          {t({
            en: "Renting fragmented SaaS & AI APIs drains $1,663+ and 20 hours every week. After 29 days auditing 79 live tools, however, we packaged the exact 180k-word Reality Sovereignty OS ($29/$49) and 77 self-hosted Node/CLI kits into one $59 bundle—so your margin stays yours with 0% platform cut.",
            zh: "每月散买各类 SaaS 与 AI 接口，正在白白烧掉 $1,663（¥11,900+）和大量试错时间。耗时 29 天实测 79 款在线工具后，我们把 18 万字《现实主权》数字 OS（¥99/¥199）与 77 套自托管源码包整合成 $59 合辑，所以你能一次性自建并实现 0% 平台抽成。",
          })}
        </p>
        <div className="mt-8 grid md:grid-cols-2 gap-5">
          <a
            href="https://psyverse.fun/pay?src=sanyuan"
            target="_blank"
            rel="noopener noreferrer"
            className="group block border border-paper/20 bg-ink/80 p-6 hover:border-shan transition-colors"
          >
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-shan mb-2">
              {t({ en: "DIGITAL OS · ¥99 / ¥199 · $29 / $49", zh: "数字 OS · ¥99 / ¥199 · $29 / $49" })}
            </div>
            <div className="font-display text-2xl text-paper group-hover:text-shan transition-colors">
              {t({ en: "Reality Sovereignty (180k Words)", zh: "《现实主权》五卷本完整版" })}
            </div>
            <p className="mt-2 text-sm text-bone/85 leading-relaxed">
              {t({
                en: "94-page vector PDF + offline Web-Book + Obsidian vault on one-person industrial systems and 0%-cut settlement.",
                zh: "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，涵盖一人工业联合体与独立收款架构。",
              })}
            </p>
            <div className="mt-4 font-mono text-xs text-zhen">
              {t({ en: "Unlock via psyverse.fun/pay →", zh: "前往数字自贩机解锁 →" })}
            </div>
          </a>
          <a
            href="https://sovereign-ai.psyverse.fun/?src=sanyuan"
            target="_blank"
            rel="noopener noreferrer"
            className="group block border border-paper/20 bg-ink/80 p-6 hover:border-zhen transition-colors"
          >
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-zhen mb-2">
              {t({ en: "PRODUCTION BUNDLE · $59 VS $1,663", zh: "生产套件 · $59 打包（单买 $1,663）" })}
            </div>
            <div className="font-display text-2xl text-paper group-hover:text-zhen transition-colors">
              {t({ en: "Sovereign AI Hub (79 Tools · 77 Kits)", zh: "Sovereign AI Hub（79 工具 · 77 源码包）" })}
            </div>
            <p className="mt-2 text-sm text-bone/85 leading-relaxed">
              {t({
                en: "79 live Base USDC x402 APIs & MCP endpoints plus 77 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.",
                zh: "79 款在线 Base USDC x402 API 与 MCP 端点 + 77 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。",
              })}
            </p>
            <div className="mt-4 font-mono text-xs text-shan">
              {t({ en: "Open Sovereign AI Hub →", zh: "进入 Sovereign AI Hub →" })}
            </div>
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-6 font-mono text-xs text-muted">
          <a href="https://ai-for-money.psyverse.fun/?src=sanyuan" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition-colors">
            {t({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}
          </a>
          <a href="https://psyverse.fun/payment?src=sanyuan" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition-colors">
            {t({ en: "WeChat · Alipay · Base USDC · PayPal ↗", zh: "微信 · 支付宝 · Base USDC · PayPal ↗" })}
          </a>
        </div>
      </div>
    </section>
  );
}
