"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import TrinityWheel from "@/components/TrinityWheel";

export default function TheoryView() {
  const { t } = useLang();
  return (
    <main className="pt-28 pb-10">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 starfield" />
        <div className="absolute inset-0 gradient-trinity-soft opacity-40" />
        <div className="relative max-w-4xl mx-auto px-6 py-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            {t({ en: "Theory", zh: "理论" })}
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-paper leading-tight">
            {t({ en: "Why three.", zh: "为何是三。" })}
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-bone font-display leading-snug max-w-3xl">
            {t({
              en: "Three is the smallest number that escapes opposition without collapsing into chaos. The deepest minds of every civilization have noticed.",
              zh: "三，是脱离对立而不堕入混沌的最小之数。每个文明最深的心智都注意到了。",
            })}
          </p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-16 prose-cosmos space-y-10">
        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "The Insufficiency of Two", zh: "二之不足" })}
          </h2>
          <p>
            {t({
              en: "Most of human language is binary. Light and dark. Self and other. True and false. Yes and no. Binary opposition is so close to the structure of thought that it feels like the structure of thought. But two is unstable. Two demands a third — a reason to choose, a context to interpret, a witness to decide. The third is hidden in every binary; the atlas makes it visible.",
              zh:
                "人类语言多为二元。明与暗。自与他。真与假。是与否。二元对立距思维结构之近，几如思维结构本身。然而二者不稳。二，要求其三——选择之理由、解释之语境、裁决之见证。第三者隐于每一二元之中；本图谱使之显现。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "Plato's Three Forms", zh: "柏拉图的三相" })}
          </h2>
          <p>
            {t({
              en: "In the Symposium, Plato names the Beautiful as a stepping stone to the Good. In the Republic, he names the Good as the highest of all Forms — the sun under which truth becomes visible. Across his dialogues, three Forms recur: the True, the Good, and the Beautiful. Western philosophy spends two thousand years arguing over their order, never their number.",
              zh:
                "在《会饮篇》中，柏拉图将美命名为通往善之阶；在《理想国》中，他将善命名为众相之首——使真得以可见之日。在其对话中，三相反复：真、善、美。西方哲学两千年争其次第，从不争其数。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "Kant's Three Critiques", zh: "康德三大批判" })}
          </h2>
          <p>
            {t({
              en: "Kant did not write a treatise on truth, goodness, and beauty by accident. He wrote three critiques because he had found that the human mind itself splits into three irreducible faculties: pure reason (which asks what is the case), practical reason (which asks what ought to be), and judgment (which asks what is beautiful and fitting). Three is not a number Kant chose. It is a number Kant discovered.",
              zh:
                "康德写三大批判，并非偶然。他写三批，因他发现人类心智本身分裂为三种不可化约之能：纯粹理性（问何如其是）、实践理性（问何当所然）、判断力（问何为美与契合）。三，非康德所择；三，乃康德所见。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "Daoist Three Treasures", zh: "道家三宝" })}
          </h2>
          <p>
            {t({
              en: "On the other side of Eurasia, the Daoists arrive at three on a different path. Laozi names compassion, frugality, and humility as the three treasures. The Yi Jing organizes the world by sets of three lines into eight trigrams. The Chinese cosmos, like the Greek, prefers three to one or two: heaven, earth, and humanity; sun, moon, and star.",
              zh:
                "在欧亚的另一侧，道家以另一径而至于三。老子以慈、俭、不敢为天下先为三宝。《易经》以三爻一卦组织世界，得八卦。中华宇宙，与希腊同好——三胜于一与二：天、地、人；日、月、星。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "The French Revolution's Equation", zh: "法国大革命之方程" })}
          </h2>
          <p>
            {t({
              en: "In 1789 a republic chose three words for its motto. Liberty. Equality. Fraternity. The triad is not a slogan; it is a design specification. Liberty without equality is plutocracy. Equality without liberty is tyranny. Both without fraternity is a marketplace of strangers. Two centuries later, no society on Earth has finished implementing all three.",
              zh:
                "1789 年，一个共和国择三词为口号。自由。平等。博爱。三元非口号，乃设计规范。无平等之自由，是金权；无自由之平等，是暴政；二者皆备而无博爱，是陌生人的市场。两个世纪过去，地球上无一社会完成此三者的全部实施。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "The Trinity in the Machine", zh: "机器中的三元" })}
          </h2>
          <p>
            {t({
              en: "When Vaswani and colleagues sat down in 2017 to design attention, they did not consult Plato. And yet the attention head they built has three vectors per token: query, key, value. The mechanism rediscovers the trinity from first principles. Stack a thousand such layers and feed in the world's text, and you get GPT — a machine that thinks in the same triadic grammar that built Athens.",
              zh:
                "2017 年，Vaswani 等人坐下来设计注意力时，未曾问柏拉图。然而他们所造的注意力头，每 token 有三向量：query、key、value。机制从第一性原理重发现三元。叠千层如此架构，喂以世界之文本，便得 GPT——以同一三元语法思考的机器，与构筑雅典之语法同。",
            })}
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "A Reading Practice", zh: "一种阅读练习" })}
          </h2>
          <p>
            {t({
              en: "This atlas is not a religion. It is a reading practice. When you encounter a new domain — a startup, a country, a scientific paradigm, a relationship — ask three questions. What is its truth? What is its goodness? What is its beauty? Then ask whether all three are funded. Whichever is underfunded is where the domain will eventually crack.",
              zh:
                "本图谱非宗教。它是一种阅读练习。每当你遇到一个新领域——一家创业公司、一个国家、一个科学范式、一段关系——问三题：其真何在？其善何在？其美何在？再问：三者是否皆得资助？资助最薄者，正是此领域终将开裂之处。",
            })}
          </p>
        </section>

        <section className="border-t border-white/10 pt-10">
          <h2 className="font-display text-3xl mb-4">
            {t({ en: "Where to Begin", zh: "从何开始" })}
          </h2>
          <p>
            {t({
              en: "Begin anywhere. Each entry in the atlas is self-contained, and each entry quietly contains the others. The trinity is fractal.",
              zh: "从任一处开始。图谱每一条目皆自足，又默默含纳其他。三元是分形。",
            })}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 not-prose">
            <Link href="/atlas" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-paper hover:border-zhen hover:bg-zhen/10 transition">
              {t({ en: "Open the Atlas", zh: "打开图谱" })} →
            </Link>
            <Link href="/wheel" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-bone hover:border-white/30 hover:text-paper transition">
              {t({ en: "See the Wheel", zh: "看三元轮" })}
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
