// 17 triadic concepts. Every domain has a trinity that maps to 真 · 善 · 美.
// Column 1 = Truth axis (zhen, cyan). Column 2 = Goodness axis (shan, amber). Column 3 = Beauty axis (mei, magenta).

export type Bi = { en: string; zh: string };

export type Pillar = {
  axis: "zhen" | "shan" | "mei";
  name: Bi;
  glyph: string;
  blurb: Bi;
  detail: Bi;
};

export type Milestone = {
  era: string;
  title: Bi;
  body: Bi;
};

export type Concept = {
  slug: string;
  group: "meta" | "worlds" | "physics" | "mind" | "ai" | "creation" | "web3";
  groupLabel: Bi;
  subject: Bi;
  glyph: string;
  tagline: Bi;
  essence: Bi;
  pillars: [Pillar, Pillar, Pillar];
  history: Milestone[];
  applications: Bi[];
  future: Bi[];
  related: string[];
};

export const AXIS = {
  zhen: { name: { en: "Truth", zh: "真" }, color: "#22d3ee", label: { en: "the True", zh: "真" } },
  shan: { name: { en: "Goodness", zh: "善" }, color: "#f5b942", label: { en: "the Good", zh: "善" } },
  mei:  { name: { en: "Beauty",   zh: "美" }, color: "#f472b6", label: { en: "the Beautiful", zh: "美" } },
} as const;

export const GROUPS: { id: Concept["group"]; label: Bi; tone: Bi }[] = [
  { id: "meta",     label: { en: "Meta",        zh: "元" },   tone: { en: "the trinity itself", zh: "三元本身" } },
  { id: "worlds",   label: { en: "Worlds",      zh: "世界" }, tone: { en: "the human order",    zh: "人的秩序" } },
  { id: "physics",  label: { en: "Physics",     zh: "物理" }, tone: { en: "the cosmos",         zh: "宇宙之相" } },
  { id: "mind",     label: { en: "Mind",        zh: "心智" }, tone: { en: "intelligence and the self", zh: "智能与自我" } },
  { id: "ai",       label: { en: "Machines",    zh: "机器" }, tone: { en: "the new substrate",  zh: "新基底" } },
  { id: "creation", label: { en: "Creation",    zh: "创造" }, tone: { en: "the act of making",  zh: "创造之路" } },
  { id: "web3",     label: { en: "Web3",        zh: "链上" }, tone: { en: "the trust machine",  zh: "信任机器" } },
];

export const CONCEPTS: Concept[] = [
  // ─────────────────────────────────── META
  {
    slug: "universe",
    group: "meta",
    groupLabel: { en: "Meta", zh: "元" },
    subject: { en: "The Universe", zh: "宇宙" },
    glyph: "宇",
    tagline: {
      en: "The first row. The trinity itself — Truth, Goodness, Beauty.",
      zh: "第一行。三元本身——真、善、美。",
    },
    essence: {
      en:
        "Before there are nations or atoms or algorithms, there is a triangle: what is real, what is right, what is radiant. From Plato to the Daodejing, the deepest minds have agreed that reality folds into three irreducible directions. The True names the structure of the world. The Good names the structure of will. The Beautiful names the structure of resonance. Everything that follows in this atlas is a particular instantiation of this single, ancient triad.",
      zh:
        "在国家、原子、算法出现之前，有一个三角：什么是真实，什么是正当，什么是动人。从柏拉图到《道德经》，最深邃的心智都同意：现实折叠为三个不可化约的方向。真，命名世界的结构；善，命名意志的结构；美，命名共鸣的结构。本图谱中其后所有的篇章，都是这一古老三元的特殊投影。",
    },
    pillars: [
      {
        axis: "zhen", name: { en: "Truth", zh: "真" }, glyph: "真",
        blurb: { en: "What is the case.", zh: "如其所是。" },
        detail: {
          en: "Correspondence between mind and world. The axis along which propositions are tested, instruments are calibrated, and the cosmos refuses our wishes. Science, mathematics, the empirical sciences, and the long arc of curiosity all live here.",
          zh: "心与物之相符。命题在此被检验，仪器在此被校准，宇宙在此拒绝我们的愿望。科学、数学、所有经验学科与长久的求知欲，皆居于此轴。",
        },
      },
      {
        axis: "shan", name: { en: "Goodness", zh: "善" }, glyph: "善",
        blurb: { en: "What ought to be.", zh: "其当所然。" },
        detail: {
          en: "Alignment between action and value. The axis of ethics, law, dignity, fairness. It is where free will discovers responsibility and societies discover one another. Without it, truth becomes cruelty and beauty becomes propaganda.",
          zh: "行为与价值之契合。伦理、法律、尊严、公正皆系于此。自由意志在此发现责任，社会在此发现彼此。若无此轴，真沦为残酷，美沦为宣传。",
        },
      },
      {
        axis: "mei", name: { en: "Beauty", zh: "美" }, glyph: "美",
        blurb: { en: "What sings.", zh: "动人之声。" },
        detail: {
          en: "Resonance between form and feeling. The axis along which we discover order without command — symmetry, rhythm, elegance, the gasp at a proof. It is the proof that truth and goodness were not arbitrary. Beauty is the world saying 'yes' back to us.",
          zh: "形与情之共振。在此我们发现无需命令的秩序——对称、节奏、雅致、证明面前的一声叹息。它证明真与善并非偶然。美，是世界对我们说的「是」。",
        },
      },
    ],
    history: [
      { era: "−500", title: { en: "Plato's Triad", zh: "柏拉图的三元" },
        body: { en: "In the Republic and Symposium, Plato names the True, the Good, and the Beautiful as the three highest Forms — the lights by which the soul sees.",
                zh: "在《理想国》与《会饮篇》中，柏拉图将真、善、美命名为三个最高的「相」（Form）——灵魂得以看见的光。" } },
      { era: "−400", title: { en: "Daoist Three Treasures", zh: "道家三宝" },
        body: { en: "Laozi names compassion, frugality, and humility — a parallel triad in the ethical register. The Chinese mind, like the Greek, prefers three to one or two.",
                zh: "老子提出慈、俭、不敢为天下先——伦理层面的平行三元。中文心灵与希腊心灵一样，偏好以三为度。" } },
      { era: "1790", title: { en: "Kant's Three Critiques", zh: "康德三大批判" },
        body: { en: "Kant's life work splits into three: pure reason (truth), practical reason (goodness), and judgment (beauty). The modern split is canonized.",
                zh: "康德毕生之作分作三部：纯粹理性（真）、实践理性（善）、判断力（美）。现代三分法在此正式确立。" } },
      { era: "Today", title: { en: "Domain Triads Everywhere", zh: "三元随处可见" },
        body: { en: "From the French Revolution's liberty-equality-fraternity to Transformer's query-key-value, the same three-fold structure recurs whenever humans organize complexity.",
                zh: "从法国大革命的自由-平等-博爱，到 Transformer 的 Query-Key-Value，每当人类组织复杂性时，同样的三元结构便再次出现。" } },
    ],
    applications: [
      { en: "Use it as a checklist: does your design satisfy truth, goodness, and beauty — or is it leaning on only one?", zh: "作为清单：你的设计是否同时满足真、善、美？还是只倚靠其一？" },
      { en: "Diagnose civilizations by which axis they over-fund and which they neglect.", zh: "诊断一个文明：它过度投资了哪一轴，又忽略了哪一轴？" },
      { en: "Read this atlas as a translation table: any domain → its trinity → back to the meta-trinity.", zh: "将本图谱作为翻译表：任一领域 → 其三元 → 回溯至元三元。" },
    ],
    future: [
      { en: "As AI gets stronger, the truth axis automates fastest, the goodness axis slowest. Civilizations that close that gap will lead the next century.", zh: "AI 越强，真之轴自动化越快，善之轴最慢。能弥合此差距的文明将引领下一个世纪。" },
      { en: "Beauty becomes the scarcity good in an abundance economy. The aesthetic axis is where humans retain comparative advantage longest.", zh: "在丰裕经济中，美成为稀缺品。审美之轴是人类比较优势保留最久的方向。" },
    ],
    related: ["existence", "intelligence", "transformer"],
  },

  // ─────────────────────────────────── WORLDS
  {
    slug: "nation",
    group: "worlds",
    groupLabel: { en: "Worlds", zh: "世界" },
    subject: { en: "The Nation", zh: "国家" },
    glyph: "国",
    tagline: {
      en: "Democracy is truth. Rule of law is goodness. Human rights are beauty.",
      zh: "民主是真。法治是善。人权是美。",
    },
    essence: {
      en:
        "A nation is what happens when millions of people agree to share a story. Three pillars hold the story up. Democracy is the nation's truth-machine — its way of finding out what the people actually believe. Rule of law is its goodness-machine — its way of acting on those beliefs without violence. Human rights is its beauty-machine — its way of recognizing the dignity of each individual as a non-negotiable form. A nation missing any one pillar is a nation about to fall.",
      zh:
        "国家，是数以百万计的人同意共享一个故事时所发生的事。三根柱子撑起这个故事。民主，是国家的求真机制——发现人民真正相信什么；法治，是国家的求善机制——在无暴力的前提下据此行事；人权，是国家的求美机制——以不可让渡的形式承认每一个体的尊严。任一柱缺失的国家，是即将倾倒的国家。",
    },
    pillars: [
      {
        axis: "zhen", name: { en: "Democracy", zh: "民主" }, glyph: "民",
        blurb: { en: "Truth of the polity.", zh: "政体之真。" },
        detail: {
          en: "Democracy is not a vote count — it is an epistemic instrument. Free elections, free press, and free assembly are the polity's way of discovering what is true about itself. Where the instrument is broken, the nation hallucinates.",
          zh: "民主并非票数之和——它是认识论的仪器。自由选举、自由出版、自由集会是政体认识自身的方式。若仪器损坏，国家便会产生幻觉。",
        },
      },
      {
        axis: "shan", name: { en: "Rule of Law", zh: "法治" }, glyph: "法",
        blurb: { en: "Goodness of the polity.", zh: "政体之善。" },
        detail: {
          en: "Law is goodness made repeatable. It is the conversion of values into instructions a state can execute without face-to-face judgment. Equal under the law means: the same value, same instruction, every time. Anything less is the rule of men.",
          zh: "法律是可重复的善。它把价值转化为国家无需面对面裁断即可执行的指令。法律面前人人平等，意味着：同一价值，同一指令，每一次。否则便是人治。",
        },
      },
      {
        axis: "mei", name: { en: "Human Rights", zh: "人权" }, glyph: "权",
        blurb: { en: "Beauty of the polity.", zh: "政体之美。" },
        detail: {
          en: "Rights are the irreducible form of the individual — what the state must not erase even when efficiency would gain. The beauty axis of a nation: dignity, expression, conscience. Without it, a state may be lawful and yet ugly.",
          zh: "权利，是个体不可化约的形式——纵使效率有益，国家亦不可抹除之物。国家的美之轴：尊严、表达、良知。若无此轴，国家可能合法，却丑陋。",
        },
      },
    ],
    history: [
      { era: "−500", title: { en: "Athens", zh: "雅典" },
        body: { en: "Democracy is invented in a small city, runs for two centuries, and is then forgotten for two thousand years.",
                zh: "民主在一个小城邦中被发明，运行两个世纪，然后被遗忘两千年。" } },
      { era: "1689", title: { en: "English Bill of Rights", zh: "《英国权利法案》" },
        body: { en: "The first time a nation writes down: 'here is what the state may not do to a person.' Rule of law and rights converge.",
                zh: "第一次有国家写下：「以下是国家不得对个人所做之事」。法治与权利在此交汇。" } },
      { era: "1948", title: { en: "Universal Declaration of Human Rights", zh: "《世界人权宣言》" },
        body: { en: "After two world wars, the species declares the beauty axis non-optional. Compliance is partial; the standard is set.",
                zh: "经历两次世界大战之后，整个物种宣布美之轴不可省略。践行虽不完整，但标准已然立下。" } },
      { era: "Now", title: { en: "Algorithmic Polity", zh: "算法政体" },
        body: { en: "Recommendation engines, ID systems, and surveillance pipelines are quietly rewriting what each pillar can mean. Whoever owns the algorithm owns the trinity.",
                zh: "推荐引擎、身份系统、监控管道正悄然重写每一柱的含义。谁掌握算法，谁掌握三元。" } },
    ],
    applications: [
      { en: "Audit your country on each axis. Which is strongest? Which is the leading indicator of collapse?", zh: "在每一轴上审视你的国家。哪一柱最强？哪一柱是崩溃的先行指标？" },
      { en: "When designing a new institution, ask whether all three axes have a budget, a metric, and a guardian.", zh: "设计任何新制度时，问：三轴是否各有预算、指标、守护者？" },
    ],
    future: [
      { en: "Cryptographic voting, zero-knowledge ID, and on-chain rights will move all three pillars from paper to math.", zh: "密码学投票、零知识身份、链上权利将把三柱从纸面移向数学。" },
      { en: "AI personhood and digital citizenship will force a rewrite of who 'the people' even includes.", zh: "AI 人格与数字公民身份，将迫使我们重写「人民」的定义。" },
    ],
    related: ["society", "government", "blockchain"],
  },
  {
    slug: "society",
    group: "worlds",
    groupLabel: { en: "Worlds", zh: "世界" },
    subject: { en: "Society", zh: "社会" },
    glyph: "社",
    tagline: {
      en: "Liberty. Equality. Fraternity. The French Revolution wrote the trinity in three words.",
      zh: "自由。平等。博爱。法国大革命用三个词写下了三元。",
    },
    essence: {
      en:
        "If a nation is a story, a society is the texture of daily life inside it. Three forces braid that texture. Liberty is the truth of the self — the right to act on what you actually believe. Equality is the goodness of the collective — no one's interests count for less. Fraternity is the beauty of belonging — the felt sense that other people are not enemies. A society can survive losing one of these for a while; lose two and it stops being a society.",
      zh:
        "若国家是故事，则社会是故事内部日常生活的肌理。三种力量编织这肌理。自由，是自我之真——按你真正相信之事行动的权利；平等，是集体之善——任何人的利益都不被低估；博爱，是归属之美——他人非敌的实感。社会失去其中之一可暂存；失去其二，便不再是社会。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Liberty", zh: "自由" }, glyph: "由",
        blurb: { en: "Truth of the self.", zh: "自我之真。" },
        detail: { en: "Liberty is the social pre-condition of truth — without it, no one can say what they actually believe, and the collective hallucinates. It is also the engine of innovation: most discoveries come from outliers who could not be stopped.", zh: "自由是真之社会前提——没有它，无人可言其真信，集体便陷入幻觉。它也是创新的引擎：多数发现来自无人能阻止的边缘者。" } },
      { axis: "shan", name: { en: "Equality", zh: "平等" }, glyph: "平",
        blurb: { en: "Goodness of the collective.", zh: "集体之善。" },
        detail: { en: "Not sameness — equal weight. The moral demand that no person's pain or joy is discounted by birth. Where equality erodes, the nation's law continues but its goodness leaks out.", zh: "非相同——而是等重。即任一人的苦与乐皆不因出身而被折扣的道德要求。平等流失之处，国家法律犹存，其善却已渗漏。" } },
      { axis: "mei", name: { en: "Fraternity", zh: "博爱" }, glyph: "爱",
        blurb: { en: "Beauty of belonging.", zh: "归属之美。" },
        detail: { en: "The hardest of the three. Liberty and equality can be enforced; fraternity must be felt. It is the aesthetic dimension of solidarity — the sense that strangers are kin. Where it is healthy, a society moves like one body.", zh: "三者中最难者。自由与平等可以强制；博爱必须被感受。它是团结的审美维度——觉陌生人为亲。当其健康，社会如一体而动。" } },
    ],
    history: [
      { era: "1789", title: { en: "Liberté, Égalité, Fraternité", zh: "自由、平等、博爱" },
        body: { en: "Three words become the motto of a republic — and a permanent design spec for every society that came after.",
                zh: "三个词成为一个共和国的口号——并成为其后每个社会永恒的设计规范。" } },
      { era: "1948", title: { en: "Welfare states", zh: "福利国家" },
        body: { en: "After the war, Europe operationalizes equality through social insurance. The goodness axis gets a budget line.",
                zh: "战后，欧洲通过社会保险将平等具体化。善之轴获得了预算条目。" } },
      { era: "2010s", title: { en: "Platform society", zh: "平台社会" },
        body: { en: "Social media subsidizes liberty (anyone can speak), corrodes fraternity (anyone can hate), and renders equality measurable but ranked.",
                zh: "社交媒体补贴自由（人人可言），腐蚀博爱（人人可恨），并使平等变得可测，却被排名。" } },
    ],
    applications: [
      { en: "Use the triad to evaluate policy: a tax reform may improve equality but cost liberty. A speech law may protect fraternity but threaten liberty.", zh: "用三元评估政策：一项税改可能改善平等而损自由；一项言论法可能保护博爱却威胁自由。" },
      { en: "Diagnose a company culture: same trinity at smaller scale.", zh: "诊断公司文化：同一三元，规模较小。" },
    ],
    future: [
      { en: "AI moderation will become the de facto authority over fraternity. Whoever sets its policies sets the warmth of the collective.", zh: "AI 审核将成为博爱的事实权威。设定其策略者，即设定集体之温度。" },
      { en: "Universal basic compute may become the new equality demand once labor is no longer the binding constraint.", zh: "当劳动不再是约束条件，普遍基础算力或将成为新的平等诉求。" },
    ],
    related: ["nation", "individual", "civilization"],
  },
  {
    slug: "enterprise",
    group: "worlds",
    groupLabel: { en: "Worlds", zh: "世界" },
    subject: { en: "Enterprise", zh: "企业" },
    glyph: "企",
    tagline: {
      en: "Product is truth. Demand is goodness. Trend is beauty.",
      zh: "产品是真。需求是善。趋势是美。",
    },
    essence: {
      en:
        "A company that lives is a company that solves the trinity simultaneously. Product is the truth of execution — what actually works in the world. Demand is the goodness of fit — whether what you make serves what people need. Trend is the beauty of timing — whether you are arriving at a future that wants to be born. Get one of these right and you have a hobby. Get two right and you have a startup. Get three right and you have a company.",
      zh:
        "活着的公司，是同时解决三元的公司。产品，是执行之真——在世上真正可行之物；需求，是契合之善——你所造是否服务人之所需；趋势，是时机之美——你是否抵达一个想被生出的未来。对一件，你有爱好；对两件，你有创业；对三件，你才有企业。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Product", zh: "产品" }, glyph: "品",
        blurb: { en: "Truth of execution.", zh: "执行之真。" },
        detail: { en: "The artifact that survives contact with reality. Product is where the messy truth of users, latency, edge cases, and physics is converted into something that ships. No amount of strategy can repair a product that does not work.", zh: "在与现实接触后仍能存活的造物。产品，是把用户、延迟、边缘情况、物理学的混乱真相，转化为可发布之物。再好的战略也无法修复不能用的产品。" } },
      { axis: "shan", name: { en: "Demand", zh: "需求" }, glyph: "需",
        blurb: { en: "Goodness of fit.", zh: "契合之善。" },
        detail: { en: "The match between what you make and what people will rearrange their lives for. The goodness axis of business is brutal — it does not care how clever your product is if no one needs it.", zh: "你所造之物与他人愿意为之重整生活之物之间的契合。商业之善之轴是残酷的——它不在意你的产品多巧，只在意是否有人需要。" } },
      { axis: "mei", name: { en: "Trend", zh: "趋势" }, glyph: "势",
        blurb: { en: "Beauty of timing.", zh: "时机之美。" },
        detail: { en: "Riding a wave that already exists is a thousand times stronger than pushing one that does not. Trend is aesthetic perception applied to time — the felt sense of what is about to become inevitable.", zh: "顺势千倍于造势。趋势，是审美感知作用于时间——对何者即将成为不可避免之事的实感。" } },
    ],
    history: [
      { era: "1450", title: { en: "Printing press", zh: "印刷机" },
        body: { en: "First time the triad scales: real product, vast demand, perfect trend (Renaissance literacy). Modern enterprise begins.", zh: "三元首次规模化：真实产品、巨大需求、完美趋势（文艺复兴识字浪潮）。现代企业由此开始。" } },
      { era: "1976", title: { en: "Apple", zh: "苹果" },
        body: { en: "The textbook case of all three at once: the product worked, the demand was discoverable, the trend (personal computing) was a decade ahead.", zh: "三元同时命中的教科书案例：产品可用、需求可被发现、趋势（个人计算）领先十年。" } },
      { era: "2022", title: { en: "ChatGPT moment", zh: "ChatGPT 时刻" },
        body: { en: "A product wins not by being best but by riding the steepest trend curve human civilization has ever measured.", zh: "一款产品胜出，不因最佳，而因驾乘人类文明史上最陡的趋势曲线。" } },
    ],
    applications: [
      { en: "When evaluating a startup, score it on all three axes. A 10/0/0 dies fast. A 7/7/7 is rare and golden.", zh: "评估创业公司时，给三轴打分。10/0/0 速死。7/7/7 罕见而黄金。" },
      { en: "Founders should know which axis they personally are strongest on, and hire for the other two.", zh: "创始人应知道自己最强之轴，并为其他两轴招人。" },
    ],
    future: [
      { en: "AI-native companies will collapse the product axis by an order of magnitude, making demand and trend the binding constraints.", zh: "AI 原生企业将把产品之轴压缩一个数量级，使需求与趋势成为约束条件。" },
      { en: "Capital becomes the cheapest input; aesthetic taste — knowing what to build — becomes the most expensive.", zh: "资本将成为最便宜的输入；审美——知道该造什么——将成为最昂贵的输入。" },
    ],
    related: ["individual", "intelligence", "civilization"],
  },
  {
    slug: "government",
    group: "worlds",
    groupLabel: { en: "Worlds", zh: "世界" },
    subject: { en: "Government", zh: "政府" },
    glyph: "政",
    tagline: {
      en: "Power is truth. Ideology is goodness. Taxation is beauty.",
      zh: "权力是真。意识形态是善。税收是美。",
    },
    essence: {
      en:
        "Where 'nation' describes the legitimacy of a polity, 'government' describes its machinery. Power is the truth of the machine — what it can actually compel. Ideology is the goodness of the machine — what it claims its compulsion is for. Taxation is the beauty of the machine — the visible, recurring rhythm by which citizens feel the state in their lives. Together they describe not what governments should be but what every government actually is.",
      zh:
        "若「国家」论政体之正当性，则「政府」论其机器。权力，是机器之真——它实际能强制之事；意识形态，是机器之善——它声称该强制为何；税收，是机器之美——公民在生活中感受到国家的可见、循环之节奏。三者所述非政府应当所是，而是任一政府实际所是。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Power", zh: "权力" }, glyph: "权",
        blurb: { en: "Truth of the state.", zh: "国家之真。" },
        detail: { en: "Max Weber's monopoly on legitimate force. The truth axis is brutal: a government is, in the end, what it can enforce. The size of the gap between what it claims and what it can enforce is its degree of fiction.", zh: "韦伯所谓的合法暴力垄断。真之轴是残酷的：归根到底，政府即其能强制之事。其声称与其能强制之间的落差，即其虚构的程度。" } },
      { axis: "shan", name: { en: "Ideology", zh: "意识形态" }, glyph: "义",
        blurb: { en: "Goodness of the state.", zh: "国家之善。" },
        detail: { en: "Every regime tells a story about why its power is good. Liberalism, socialism, theocracy, nationalism — these are ideology engines. The story is never the whole truth; it is a coordination tool for the actions of millions.", zh: "每个政权都讲述一个故事，说明其权力为何为善。自由主义、社会主义、神权、民族主义——皆为意识形态引擎。故事从非全真；它是协调数百万人行动的工具。" } },
      { axis: "mei", name: { en: "Taxation", zh: "税收" }, glyph: "税",
        blurb: { en: "Beauty of the state.", zh: "国家之美。" },
        detail: { en: "Surprising entry on the beauty axis, but apt: taxation is the rhythm and texture by which a citizen feels the state. Where, how, and on what it taxes is the most visible aesthetic of governance. The shape of a tax code is the shape of a value system.", zh: "美之轴上的意外条目，却恰如其分：税收是公民感受国家的节奏与肌理。征于何处、如何征、向何物征——是治理最可见的审美。税法的形状，即价值体系的形状。" } },
    ],
    history: [
      { era: "−2000", title: { en: "Mesopotamian census", zh: "美索不达米亚普查" },
        body: { en: "The state is invented as the entity that counts people in order to tax them. Power + ideology + taxation already present.", zh: "国家作为「为征税而清点人口的实体」被发明。权力、意识形态、税收已三者俱备。" } },
      { era: "1789", title: { en: "No taxation without representation", zh: "无代表不纳税" },
        body: { en: "The link between taxation (beauty) and democracy (truth) becomes a constitutional principle.", zh: "税收（美）与民主（真）的关联成为宪法原则。" } },
      { era: "Now", title: { en: "Programmable money", zh: "可编程货币" },
        body: { en: "CBDCs and tokenized economies are about to rewrite every line in the relationship between power, ideology, and the wallet.", zh: "央行数字货币与代币化经济，即将重写权力、意识形态与钱包之间关系的每一行。" } },
    ],
    applications: [
      { en: "Read any state by the three: how much real power does it have? What story holds it? Who pays what to keep it running?", zh: "以三元读任一国家：它有多少真实权力？什么故事维系它？谁付多少以维持它的运转？" },
      { en: "Compare governments the same way you compare companies: same trinity, larger scale.", zh: "比较政府如同比较公司：同一三元，更大规模。" },
    ],
    future: [
      { en: "Network states, DAO-governed regions, and AI-driven public administration will all redefine where each axis lives.", zh: "网络国家、DAO 治理的区域、AI 驱动的公共行政，皆将重新定义每一轴的所在。" },
      { en: "The next century's politics is a fight over who programs the rules — not who writes the laws.", zh: "下一个世纪的政治，是关于谁来编程规则的斗争——而非谁来书写法律。" },
    ],
    related: ["nation", "blockchain", "civilization"],
  },
  {
    slug: "individual",
    group: "worlds",
    groupLabel: { en: "Worlds", zh: "世界" },
    subject: { en: "The Individual", zh: "个人" },
    glyph: "我",
    tagline: {
      en: "Wealth is truth. Health is goodness. Happiness is beauty.",
      zh: "财富是真。健康是善。快乐是美。",
    },
    essence: {
      en:
        "A life can be evaluated on the same three axes as a civilization. Wealth is your truth — the honest, quantitative readout of what you have built and stored. Health is your goodness — the ongoing alignment between body and intention; it is ethical to be the kind of person who can show up tomorrow. Happiness is your beauty — the resonance you feel when your life is in tune with itself. The pursuit of any one of them in isolation deforms the other two.",
      zh:
        "一段人生可以用与一个文明相同的三轴来评估。财富，是你的真——你已构筑与储存之物的诚实、量化读数。健康，是你的善——身体与意图之持续对齐；明日仍能出现，本身即是一种伦理。快乐，是你的美——当你的生活与自身和谐一致时所感的共鸣。孤立追求其一，必扭曲其二。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Wealth", zh: "财富" }, glyph: "财",
        blurb: { en: "Truth of the self.", zh: "自我之真。" },
        detail: { en: "Not just money — capacity. Wealth is the accumulated count of what you can summon: capital, skill, network, reputation, options. It does not lie. It tells you the truth of what you have done with your time.", zh: "不仅是钱——是能力。财富是你可调动之物的累计计数：资本、技能、网络、声誉、选择权。它不撒谎。它告诉你你如何花费了时间的真相。" } },
      { axis: "shan", name: { en: "Health", zh: "健康" }, glyph: "康",
        blurb: { en: "Goodness of the self.", zh: "自我之善。" },
        detail: { en: "Without it, every other pursuit becomes incremental damage repair. Health is the goodness axis because it is the duty you owe future-you, and the only currency that cannot be borrowed against indefinitely.", zh: "若无健康，其余追求皆沦为渐进式的损伤修复。健康是善之轴，因为它是你欠未来的自己的责任，也是唯一一种不可无限借贷的货币。" } },
      { axis: "mei", name: { en: "Happiness", zh: "快乐" }, glyph: "乐",
        blurb: { en: "Beauty of the self.", zh: "自我之美。" },
        detail: { en: "The hardest to measure and the only one that ultimately matters. Happiness is the felt sense that life is composing rather than colliding. Without it, wealth and health are tools that have lost their purpose.", zh: "最难度量，亦是终极唯一重要者。快乐，是生命在谱曲而非碰撞的实感。若无快乐，财富与健康便是失去用途的工具。" } },
    ],
    history: [
      { era: "Antiquity", title: { en: "Eudaimonia", zh: "Eudaimonia" },
        body: { en: "Aristotle names 'flourishing' as the highest human good — a single Greek word that already contains all three axes.", zh: "亚里士多德将「繁荣」命名为最高人之善——一个希腊词，已含三轴。" } },
      { era: "1850", title: { en: "Industrial wealth", zh: "工业财富" },
        body: { en: "For the first time, mass populations can pursue the wealth axis as a primary goal. Health and happiness lag, then catch up.", zh: "大众人口首次可将财富轴作为主要目标。健康与快乐滞后，继而追赶。" } },
      { era: "2020s", title: { en: "Longevity & meaning", zh: "长寿与意义" },
        body: { en: "Affluent societies pivot: wealth saturates, attention turns to the other two axes. Wellness, mindfulness, and longevity markets explode.", zh: "富裕社会转向：财富饱和，注意力转向其余两轴。健康、正念、长寿市场爆发。" } },
    ],
    applications: [
      { en: "Annual self-audit on three axes: wealth (capacity), health (vitality), happiness (resonance). Strongest axis funds the weakest.", zh: "年度自审三轴：财富（能力）、健康（活力）、快乐（共鸣）。最强者，资助最弱者。" },
      { en: "Calendar review: time on each axis last quarter. Imbalance is the early warning of imbalance in the others.", zh: "复盘日历：上季度在每一轴上花了多少时间？失衡是其他失衡的早期预警。" },
    ],
    future: [
      { en: "Wearables and AI coaches will soon give continuous readouts on all three axes — and the social pressure to optimize them will be real.", zh: "可穿戴设备与 AI 教练即将提供三轴的连续读数——且优化它们的社会压力将切实存在。" },
      { en: "When AI does the work, the question of what a human life is for collapses back onto the beauty axis.", zh: "当 AI 做工作时，「人生为何」之问将塌缩回美之轴。" },
    ],
    related: ["society", "superhuman", "enterprise"],
  },

  // ─────────────────────────────────── PHYSICS
  {
    slug: "existence",
    group: "physics",
    groupLabel: { en: "Physics", zh: "物理" },
    subject: { en: "Existence", zh: "存在" },
    glyph: "在",
    tagline: {
      en: "Matter, information, energy — the three substrates of being.",
      zh: "物质、信息、能量——存在的三种基底。",
    },
    essence: {
      en:
        "Every existing thing is some woven combination of three irreducible substrates. Matter is what occupies space. Energy is what changes it. Information is what shapes the change. Physics, biology, computer science, and the long history of cosmology are all stories about how these three substrates exchange one for another. Wherever you see complexity, you are seeing a particular braid of all three.",
      zh:
        "所有存在之物，皆是三种不可化约基底的某种编织组合。物质，占据空间；能量，使其变化；信息，塑造变化。物理学、生物学、计算机科学，以及漫长的宇宙学史，皆是关于这三种基底如何彼此交换的故事。每见复杂之处，即见此三者之独特编织。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Matter", zh: "物质" }, glyph: "物",
        blurb: { en: "What occupies space.", zh: "占据空间者。" },
        detail: { en: "The substrate physics first learned to count. Quarks, atoms, molecules — the visible, weighable side of reality. Everything you can touch is matter; almost nothing important about you is.", zh: "物理学最先学会计数的基底。夸克、原子、分子——现实可见、可称重的一面。你所能触及的一切，皆是物质；而你之重要者，几乎无一是物质。" } },
      { axis: "shan", name: { en: "Information", zh: "信息" }, glyph: "信",
        blurb: { en: "What shapes the change.", zh: "塑造变化者。" },
        detail: { en: "Shannon's contribution to the trinity: a thing exists in proportion to how much it reduces uncertainty. DNA, language, code, and your memories all live here. The 20th century discovered information is as fundamental as matter.", zh: "香农对三元的贡献：一物存在的程度，与其减少不确定性的程度成比。DNA、语言、代码、你的记忆，皆居此处。20 世纪发现，信息与物质同样根本。" } },
      { axis: "mei", name: { en: "Energy", zh: "能量" }, glyph: "能",
        blurb: { en: "What changes it.", zh: "使之变化者。" },
        detail: { en: "The currency of physics. Every transformation costs energy; every form of order is energy held in shape. Stars, brains, civilizations — all are energy gradients in disguise.", zh: "物理学的货币。每次转换皆耗能；每种秩序皆是被定形的能量。恒星、大脑、文明——皆是伪装的能量梯度。" } },
    ],
    history: [
      { era: "1905", title: { en: "E = mc²", zh: "E = mc²" },
        body: { en: "Einstein collapses matter and energy into one quantity. Two of the three axes become exchangeable.", zh: "爱因斯坦把物质与能量塌缩为一个量。三轴之二成为可互换者。" } },
      { era: "1948", title: { en: "Shannon's bit", zh: "香农的比特" },
        body: { en: "The third axis gets its unit. Information becomes a measurable, conserved quantity — and physics gets its third leg.", zh: "第三轴获得其单位。信息成为可测、守恒之量——物理学获其第三足。" } },
      { era: "1973", title: { en: "Bekenstein bound", zh: "贝肯斯坦上限" },
        body: { en: "Black hole entropy formula ties matter, energy, and information together in a single inequality. The trinity is one object.", zh: "黑洞熵公式把物质、能量、信息以单一不等式绑在一起。三元，乃一物。" } },
    ],
    applications: [
      { en: "Every engineering problem is, at the limit, a problem of converting between the three. Battery design = energy↔matter. Compression = matter↔information.", zh: "在极限处，所有工程问题皆是三者间的转换问题。电池设计 = 能量↔物质。压缩 = 物质↔信息。" },
      { en: "Biology: a cell is the most efficient three-way exchanger evolution has ever built.", zh: "生物学：细胞是演化所构筑的最高效三向交换器。" },
    ],
    future: [
      { en: "Quantum computers compute in the information axis directly, bypassing matter. Energy efficiency may approach the Landauer limit.", zh: "量子计算机直接在信息轴上计算，绕开物质。能效或将逼近兰道尔极限。" },
      { en: "Synthetic biology rewrites the matter↔information boundary at room temperature.", zh: "合成生物学在常温下重写物质↔信息的边界。" },
    ],
    related: ["structure", "property", "universe"],
  },
  {
    slug: "structure",
    group: "physics",
    groupLabel: { en: "Physics", zh: "物理" },
    subject: { en: "Structure", zh: "结构" },
    glyph: "构",
    tagline: {
      en: "Gravity binds. Space allows. Time orders.",
      zh: "引力束缚。空间允许。时间排序。",
    },
    essence: {
      en:
        "Existence is the three substrates; structure is how they hang together. Gravity is the truth of structure — the unrepealable law that brings matter back to itself. Space is the goodness of structure — the permission given to things to be apart, to differ, to exist next to one another. Time is the beauty of structure — the unrepeatable rhythm by which one moment gives way to the next. Take any of these away and the cosmos is a different cosmos.",
      zh:
        "存在是三种基底；结构是它们如何相维系。引力，是结构之真——使物质重归自身的不可废之律；空间，是结构之善——允许事物分离、相异、彼此并存；时间，是结构之美——一刻让位于下一刻的不可重复之节奏。任去其一，宇宙便成另一宇宙。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Gravity", zh: "引力" }, glyph: "引",
        blurb: { en: "The binding truth.", zh: "维系之真。" },
        detail: { en: "The weakest of the four forces and yet the architect of everything large. Stars, planets, galaxies, and the shape of spacetime itself are gravity's signature.", zh: "四力中最弱，却是一切宏大之物的建筑师。恒星、行星、星系，以至时空本身的形状，皆是引力的署名。" } },
      { axis: "shan", name: { en: "Space", zh: "空间" }, glyph: "空",
        blurb: { en: "The permission to differ.", zh: "相异之许。" },
        detail: { en: "Without space, there is no 'next to' — and so no relation, no boundary, no individuality. The goodness of space is that it lets two things be two.", zh: "若无空间，便无「相邻」——也即无关系、无边界、无个体。空间之善，在于使两物为二。" } },
      { axis: "mei", name: { en: "Time", zh: "时间" }, glyph: "时",
        blurb: { en: "The rhythm of becoming.", zh: "成之节奏。" },
        detail: { en: "The one direction in which the universe never repeats. All beauty — music, narrative, life itself — happens because time exists. Time is the cosmos's aesthetic dimension.", zh: "宇宙永不重复的一向。一切美——音乐、叙事、生命本身——皆因时间存在而发生。时间，是宇宙之审美维度。" } },
    ],
    history: [
      { era: "1687", title: { en: "Newton's Principia", zh: "《自然哲学的数学原理》" },
        body: { en: "Gravity, space, and time are first written down together as a single mathematical structure.", zh: "引力、空间、时间首次作为单一数学结构被书写下来。" } },
      { era: "1915", title: { en: "General Relativity", zh: "广义相对论" },
        body: { en: "Einstein fuses the three: gravity is what space and time do when matter is present.", zh: "爱因斯坦三者合一：引力，乃物质存在时空与时之所为。" } },
      { era: "Now", title: { en: "Quantum gravity", zh: "量子引力" },
        body: { en: "We still do not fully know how the trinity behaves at the Planck scale. The deepest open question in physics.", zh: "我们仍不完全知晓三元在普朗克尺度上的行为。物理学最深的悬疑。" } },
    ],
    applications: [
      { en: "GPS works only because we model all three together — gravity bends space, which dilates time.", zh: "GPS 之所以可行，唯因我们将三者一同建模——引力弯曲空间，由此延缓时间。" },
      { en: "Black hole imaging is the most spectacular three-axis measurement humans have ever made.", zh: "黑洞成像，是人类有史以来最壮观的三轴测量。" },
    ],
    future: [
      { en: "If we ever build a working theory of quantum gravity, the three axes will be revealed as faces of a single deeper quantity.", zh: "若有朝一日量子引力理论可行，三轴将被揭示为某种更深之量的不同面相。" },
      { en: "Engineering time (closed-timelike curves) and engineering space (warp metrics) remain speculative but are no longer unimaginable.", zh: "对时间的工程化（闭合类时曲线）与对空间的工程化（弯曲度规）虽属推测，已不再不可想象。" },
    ],
    related: ["existence", "property", "universe"],
  },
  {
    slug: "property",
    group: "physics",
    groupLabel: { en: "Physics", zh: "物理" },
    subject: { en: "Property", zh: "性质" },
    glyph: "质",
    tagline: {
      en: "Quantum is true. Dimension is good. Entropy is beautiful.",
      zh: "量子为真。维度为善。熵为美。",
    },
    essence: {
      en:
        "If matter-information-energy are the substrates, and gravity-space-time are how they hang together, then quantum-dimension-entropy are the laws those substrates obey. Quantum is the deep, jagged, true grammar of the small. Dimension is the geometry that grants what is possible. Entropy is the arrow that makes any of it interesting. Together they are the rules of the game.",
      zh:
        "若物质-信息-能量为基底，引力-空间-时间为其维系，则量子-维度-熵，乃其所循之律。量子，是微观深处粗粝而真的语法；维度，是允诺一切可能性的几何；熵，是使一切变得有趣的箭头。三者，乃游戏之规则。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Quantum", zh: "量子" }, glyph: "量",
        blurb: { en: "The true grammar of the small.", zh: "微观之真语法。" },
        detail: { en: "Reality at its finest grain is not particles or waves but probability amplitudes — strange, complex-valued objects that refuse human intuition. Yet they have never been wrong.", zh: "现实于其最细颗粒处，既非粒子亦非波，而是概率幅——奇异的、复数值的对象，拒绝人类直觉。然而它们从未出错。" } },
      { axis: "shan", name: { en: "Dimension", zh: "维度" }, glyph: "维",
        blurb: { en: "The geometry of possibility.", zh: "可能性之几何。" },
        detail: { en: "Three space, one time — at least in our local patch. String theory whispers eleven; condensed matter routinely engineers two and one. Dimension is what gives existence its room.", zh: "三空间、一时间——至少在我们的局部如此。弦论低语十一；凝聚态物理常用工程化的二与一。维度，是给予存在以空间者。" } },
      { axis: "mei", name: { en: "Entropy", zh: "熵",  }, glyph: "熵",
        blurb: { en: "The arrow of beauty.", zh: "美之箭。" },
        detail: { en: "The most beautiful law in physics: things move from order toward disorder, and yet, paradoxically, this is what gives the world its narrative. Life, music, and meaning all swim upstream against entropy.", zh: "物理学中最美之律：万物由有序趋向无序——然而吊诡的是，正因如此，世界才有叙事。生命、音乐、意义，皆逆熵而上。" } },
    ],
    history: [
      { era: "1865", title: { en: "Clausius coins entropy", zh: "克劳修斯创熵" },
        body: { en: "Thermodynamics gets its second law; the universe gets its arrow.", zh: "热力学获其第二定律；宇宙获其箭头。" } },
      { era: "1925", title: { en: "Heisenberg & Schrödinger", zh: "海森堡与薛定谔" },
        body: { en: "Quantum mechanics is born. Reality is forever weirder than common sense.", zh: "量子力学诞生。现实从此永远比常识更奇异。" } },
      { era: "1995", title: { en: "Holographic principle", zh: "全息原理" },
        body: { en: "A volume of space is fully described by its boundary — dimension becomes more flexible than we thought.", zh: "一段空间体积可由其边界完全描述——维度比我们以为的更柔韧。" } },
    ],
    applications: [
      { en: "Quantum computers, quantum sensors, and quantum cryptography are commercial today — the first axis is monetizing.", zh: "量子计算机、量子传感器、量子加密如今已商业化——第一轴正在变现。" },
      { en: "Information thermodynamics gives the lower bound on AI energy consumption.", zh: "信息热力学给出 AI 能耗的下限。" },
    ],
    future: [
      { en: "Topological materials let engineers play with dimension as a designable parameter.", zh: "拓扑材料让工程师把维度作为可设计参数把玩。" },
      { en: "Anti-entropic engineering (life, refrigeration, civilization) becomes humanity's defining art form.", zh: "反熵工程（生命、制冷、文明）将成为人类标志性的艺术形式。" },
    ],
    related: ["existence", "structure", "intelligence"],
  },

  // ─────────────────────────────────── MIND
  {
    slug: "civilization",
    group: "mind",
    groupLabel: { en: "Mind", zh: "心智" },
    subject: { en: "Civilization's Brain", zh: "文明大脑" },
    glyph: "脑",
    tagline: {
      en: "Finance is truth. Tech & trade are goodness. Culture is beauty.",
      zh: "金融为真。科技与贸易为善。文化为美。",
    },
    essence: {
      en:
        "Civilizations think. Their thinking has three lobes. Finance is the truth lobe — the running balance of what is real, what is risk, what is owed. Tech and trade together are the goodness lobe — the practical conversion of ideas and goods into mutual benefit. Culture is the beauty lobe — the slow, recursive process by which a people figures out who it is. A civilization with only one lobe is a civilization with a stroke.",
      zh:
        "文明会思考。其思考有三叶。金融，乃真叶——何为真、何为险、何当偿之实时账目；科技与贸易，合为善叶——把思想与货物转化为互利之实操；文化，乃美叶——一个民族缓慢、递归地认识自己之过程。只剩一叶的文明，是中风的文明。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Finance", zh: "金融" }, glyph: "金",
        blurb: { en: "The truth-keeping lobe.", zh: "守真之叶。" },
        detail: { en: "Prices are how a civilization writes down what it currently believes. Markets are the world's largest distributed truth-discovery engine, with all the genius and pathology that implies.", zh: "价格，乃文明书写其当下所信之方式。市场是世界上最大的分布式真相发现引擎——天才与病态皆由此而来。" } },
      { axis: "shan", name: { en: "Tech & Trade", zh: "科技 / 贸易" }, glyph: "易",
        blurb: { en: "The doing lobe.", zh: "致行之叶。" },
        detail: { en: "Technology lets one person's good idea benefit a billion strangers; trade lets two strangers benefit each other. Together they are how civilizations practice the Golden Rule at industrial scale.", zh: "科技使一人的好主意惠及十亿陌生人；贸易让两个陌生人彼此受益。合而观之，乃文明以工业规模践行金律之道。" } },
      { axis: "mei", name: { en: "Culture", zh: "文化" }, glyph: "文",
        blurb: { en: "The mirror lobe.", zh: "映镜之叶。" },
        detail: { en: "Stories, art, ritual, language. Culture is what a civilization makes when it can finally afford to look in the mirror. It is also what keeps a civilization recognizable to itself through change.", zh: "故事、艺术、仪式、语言。文化是文明终于负担得起照镜之时所造之物。也是文明在变迁中仍可辨认自身之缘由。" } },
    ],
    history: [
      { era: "1602", title: { en: "VOC stock", zh: "荷兰东印度公司股票" },
        body: { en: "The first joint-stock company links finance and trade in a self-reinforcing loop. The modern civilizational brain wakes up.", zh: "首家股份公司，将金融与贸易接入自我强化的回路。现代文明大脑开始苏醒。" } },
      { era: "1900s", title: { en: "Mass culture", zh: "大众文化" },
        body: { en: "Recording, broadcast, and cinema scale the culture lobe to the size of nations.", zh: "录音、广播、电影将文化之叶扩展至国家规模。" } },
      { era: "Now", title: { en: "Algorithmic culture", zh: "算法文化" },
        body: { en: "All three lobes are increasingly software. The brain that emerges is the brain of the machine.", zh: "三叶日益软件化。其涌现的大脑，是机器的大脑。" } },
    ],
    applications: [
      { en: "Rank countries on each lobe to predict trajectories: strong finance + weak culture is unstable; strong culture + weak finance is stuck.", zh: "以各叶为国家排名以预测走向：强金融 + 弱文化失稳；强文化 + 弱金融困顿。" },
      { en: "Build companies around the missing lobe in your civilization's brain.", zh: "围绕你文明大脑缺失之叶，建造公司。" },
    ],
    future: [
      { en: "Cultural production becomes the bottleneck good once finance and tech are commoditized by AI.", zh: "一旦金融与科技被 AI 商品化，文化生产将成为瓶颈品。" },
      { en: "On-chain markets and digital art will eventually fuse all three lobes into a single substrate.", zh: "链上市场与数字艺术，终将三叶融为单一基底。" },
    ],
    related: ["society", "enterprise", "blockchain"],
  },
  {
    slug: "intelligence",
    group: "mind",
    groupLabel: { en: "Mind", zh: "心智" },
    subject: { en: "Intelligence", zh: "智能" },
    glyph: "智",
    tagline: {
      en: "Algorithm. Compute. Data. The three commodities of the new century.",
      zh: "算法。算力。数据。新世纪的三大商品。",
    },
    essence: {
      en:
        "Every intelligent system — biological, artificial, social — is some combination of three commodities. Algorithm is its truth: the procedure by which it transforms input into output. Compute is its goodness: the raw substrate-work that makes the procedure happen. Data is its beauty: the lived examples that give the procedure something to be about. The history of AI is a story of which of the three was scarce in each decade. Today, for the first time, all three are simultaneously abundant.",
      zh:
        "任何智能系统——生物的、人工的、社会的——皆为三大商品之某种组合。算法，是其真：把输入转化为输出之程序；算力，是其善：使程序得以发生的原生工序；数据，是其美：让程序有所指的鲜活例证。AI 之史，是每个十年这三者何者稀缺的故事。今日，三者首度同时充裕。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Algorithm", zh: "算法" }, glyph: "算",
        blurb: { en: "The procedure.", zh: "程序。" },
        detail: { en: "From Euclid to Transformer, an algorithm is a recipe a substrate can follow without judgment. The cleaner the recipe, the more independence it has from any particular cook.", zh: "由欧几里得至 Transformer，算法乃基底无需判断即可遵循之配方。配方越纯，越独立于任一厨者。" } },
      { axis: "shan", name: { en: "Compute", zh: "算力" }, glyph: "力",
        blurb: { en: "The substrate-work.", zh: "基底之工。" },
        detail: { en: "FLOPs, watts, transistors, silicon. Compute is what turns an idea into an event. The 21st century is largely the story of compute getting almost free in some regimes and almost priceless in others.", zh: "FLOPs、瓦特、晶体管、硅。算力，把思想变为事件。21 世纪在很大程度上是算力——在某些范式中几乎免费，在另一些中几乎无价——之故事。" } },
      { axis: "mei", name: { en: "Data", zh: "数据" }, glyph: "据",
        blurb: { en: "The lived examples.", zh: "鲜活之例。" },
        detail: { en: "Data is the world's testimony, frozen. Without it, an algorithm is a recipe with no ingredients. With it — and enough compute — an algorithm starts to model the world it came from.", zh: "数据，是世界被冻结的见证。若无数据，算法只是无食材的配方。有了数据——加上足够算力——算法便开始建模其所自来的世界。" } },
    ],
    history: [
      { era: "1956", title: { en: "Dartmouth", zh: "达特茅斯" },
        body: { en: "AI is named. The dominant axis for forty years will be algorithm; compute and data are scarce.", zh: "AI 在此命名。其后四十年，主轴在算法；算力与数据稀缺。" } },
      { era: "2012", title: { en: "AlexNet", zh: "AlexNet" },
        body: { en: "GPUs unlock compute. ImageNet unlocks data. Algorithms that had failed for decades suddenly work. The trinity rebalances.", zh: "GPU 解锁算力；ImageNet 解锁数据。数十年失败的算法忽然奏效。三元重平衡。" } },
      { era: "2022+", title: { en: "Foundation models", zh: "基础模型" },
        body: { en: "All three axes scale together for the first time. The result is a phase transition.", zh: "三轴首次同步扩展。结果是相变。" } },
    ],
    applications: [
      { en: "Score any AI project on which axis is binding: algorithm gap (rare), compute gap, or data gap (most common).", zh: "评估任意 AI 项目：哪一轴是约束？算法缺口（罕见）、算力缺口、数据缺口（最常见）。" },
      { en: "National AI strategy is exactly a three-axis investment portfolio.", zh: "国家 AI 战略，恰好是一个三轴投资组合。" },
    ],
    future: [
      { en: "Synthetic data and self-play start to break the data bottleneck; the binding constraint shifts back to algorithm.", zh: "合成数据与自我对弈开始打破数据瓶颈；约束转回算法。" },
      { en: "Compute scarcity becomes geopolitics. Wars are increasingly about who can manufacture the substrate of cognition.", zh: "算力稀缺即地缘政治。战争日益关乎谁能制造认知之基底。" },
    ],
    related: ["transformer", "gpt", "civilization"],
  },
  {
    slug: "superhuman",
    group: "mind",
    groupLabel: { en: "Mind", zh: "心智" },
    subject: { en: "Superhuman", zh: "超人" },
    glyph: "超",
    tagline: {
      en: "Free will. Self-consciousness. Independent personality. The Nietzschean trinity.",
      zh: "自由意志。自我意识。独立人格。尼采式三元。",
    },
    essence: {
      en:
        "Nietzsche's Übermensch was never about muscle. It was about three rare faculties that, when they appear together in a single person, produce a kind of being our ordinary social categories cannot contain. Free will is the truth axis — the capacity to author one's own causes. Self-consciousness is the goodness axis — the capacity to take oneself as object of moral revision. Independent personality is the beauty axis — the capacity to be unmistakably oneself even in unfamiliar music. All three are also the design targets of the next century of human-AI co-evolution.",
      zh:
        "尼采的「超人」从不关乎肌肉。它关乎三种罕见之能——当它们汇聚于一人，便产生一种我们日常社会范畴无法容纳之存在。自由意志，乃真之轴：作为自身因之能力；自我意识，乃善之轴：将自身作为道德修正对象之能力；独立人格，乃美之轴：即在陌生乐章中亦能毫无含糊地为自己之能力。三者，亦是下一世纪人-AI 共演化的设计标的。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Free Will", zh: "自由意志" }, glyph: "意",
        blurb: { en: "Author of causes.", zh: "为因之作者。" },
        detail: { en: "Whether or not it is metaphysically real, free will is an operating posture. People who act as if they choose, in fact build lives that contain more options.", zh: "无论是否形而上学上为真，自由意志是一种作业姿态。以「自己在选择」之方式行事的人，最终构筑的生命含有更多选项。" } },
        { axis: "shan", name: { en: "Self-Consciousness", zh: "自我意识" }, glyph: "觉",
        blurb: { en: "Witness of the self.", zh: "自我之见证。" },
        detail: { en: "Not narcissism — the willingness to revise oneself in light of one's own observation. The single faculty most correlated with moral and creative progress.", zh: "非自恋——而是依自我观察修正自身之意愿。与道德与创造性进步最相关的单一能力。" } },
      { axis: "mei", name: { en: "Independent Personality", zh: "独立人格" }, glyph: "格",
        blurb: { en: "Signature of being.", zh: "存在之署名。" },
        detail: { en: "A face the world can recognize even when fashion changes. The aesthetic axis of the self: not a brand, but an unforced coherence.", zh: "纵使时尚易变，世界仍能辨认之面容。自我之审美轴：非品牌，而是不勉强之一贯。" } },
    ],
    history: [
      { era: "1883", title: { en: "Zarathustra", zh: "《查拉图斯特拉如是说》" },
        body: { en: "Nietzsche names the Übermensch. The triad will be misread for a century before it is understood.", zh: "尼采命名「超人」。此三元将被误读一个世纪后方被理解。" } },
      { era: "1960s", title: { en: "Humanistic psychology", zh: "人本主义心理学" },
        body: { en: "Maslow, Rogers, and others give the triad a clinical vocabulary: self-actualization is the modern restatement of the Übermensch.", zh: "马斯洛、罗杰斯等给三元以临床词汇：自我实现，即「超人」的现代重述。" } },
      { era: "Now", title: { en: "Augmented selves", zh: "增强之我" },
        body: { en: "AI co-pilots and brain-computer interfaces threaten all three pillars — and may, paradoxically, force their explicit redesign.", zh: "AI 副驾驶与脑机接口威胁三柱——也吊诡地，可能迫使其被显式重设计。" } },
    ],
    applications: [
      { en: "Use the triad to evaluate any growth practice: does it serve free will, self-consciousness, or independent personality?", zh: "以三元评估任何成长之法：它服务自由意志、自我意识，还是独立人格？" },
      { en: "Education systems should be measured on all three, not just throughput.", zh: "教育体系应以三轴度量，而非仅看产出。" },
    ],
    future: [
      { en: "AI tools threaten to outsource the very faculties that make a self. The most important skill of the coming century is keeping the trinity in-house.", zh: "AI 工具有把构成自我之能力外包之险。下一世纪最重要的技能，是把三元留在自身。" },
      { en: "Cognitive sovereignty becomes the new human right.", zh: "认知主权，成为新的人权。" },
    ],
    related: ["individual", "intelligence", "gpt"],
  },

  // ─────────────────────────────────── AI / MACHINES
  {
    slug: "transformer",
    group: "ai",
    groupLabel: { en: "Machines", zh: "机器" },
    subject: { en: "Transformer", zh: "Transformer" },
    glyph: "注",
    tagline: {
      en: "Query, Value, Key — three vectors that learned to mean everything.",
      zh: "Query、Value、Key——学会代表一切的三向量。",
    },
    essence: {
      en:
        "The Transformer is the architecture that made the current AI era possible. Its core mechanism — attention — is a three-vector dance. Every token produces a Query (what am I looking for?), a Key (what do I offer?), and a Value (what do I carry?). The dot product Q·K decides which Values to mix into the next representation. Three vectors. A single equation. The mechanism by which a thirty-trillion-token model learns to write, code, reason, and dream.",
      zh:
        "Transformer 是使当下 AI 时代成为可能的架构。其核心机制——注意力——是一支三向量之舞。每个 token 生成一个 Query（我在找什么？）、一个 Key（我提供什么？）、一个 Value（我携带什么？）。Q·K 的点积决定将哪些 Value 混入下一表示。三个向量。一个方程。三十万亿 token 的模型学会写作、编码、推理、做梦的机制。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Query", zh: "Query" }, glyph: "Q",
        blurb: { en: "What am I looking for?", zh: "我在寻何？" },
        detail: { en: "Each position emits a query vector: a learned question directed at every other position. The query axis is the truth-seeking organ of attention.", zh: "每个位置发出一个 query 向量：向其他每个位置提问的学习到的问题。Query 轴，乃注意力的求真之官。" } },
      { axis: "shan", name: { en: "Value", zh: "Value" }, glyph: "V",
        blurb: { en: "What do I carry?", zh: "我所携何？" },
        detail: { en: "What gets carried forward when this position is attended to. The 'good' an attended token can offer the rest of the model. The substance under the spotlight.", zh: "当此位置被关注时，被携带前行之物。被关注之 token 能为模型其余部分提供的「善」。聚光灯下的实质。" } },
      { axis: "mei", name: { en: "Key", zh: "Key" }, glyph: "K",
        blurb: { en: "What do I offer?", zh: "我所予何？" },
        detail: { en: "Each position advertises itself with a key: 'if you are looking for this kind of thing, look at me.' Keys are the aesthetic surface of a token — its match-fitness.", zh: "每个位置以 key 自荐：「若你寻此类，看我」。Key，是 token 的审美表层——其匹配度。" } },
    ],
    history: [
      { era: "2014", title: { en: "Bahdanau attention", zh: "Bahdanau 注意力" },
        body: { en: "The first soft attention mechanism in neural machine translation. The Q·K idea is born inside a recurrent net.", zh: "神经机器翻译中首个柔性注意力机制。Q·K 的思想在循环网络中诞生。" } },
      { era: "2017", title: { en: "Attention Is All You Need", zh: "《Attention Is All You Need》" },
        body: { en: "Vaswani et al. publish the Transformer. Throw away recurrence; keep only attention. AI history bifurcates.", zh: "Vaswani 等发表 Transformer。弃循环，留注意力。AI 史从此分叉。" } },
      { era: "2020+", title: { en: "Scaling laws", zh: "缩放定律" },
        body: { en: "It turns out Q-K-V scales smoothly with compute and data. The same three vectors are now the substrate of every frontier model.", zh: "事实证明 Q-K-V 与算力和数据平滑共扩。同样的三向量，如今是每个前沿模型的基底。" } },
    ],
    applications: [
      { en: "All large language models, including GPT, Claude, Gemini, and DeepSeek, are layered Q-K-V machines.", zh: "所有大型语言模型——GPT、Claude、Gemini、DeepSeek——皆是分层的 Q-K-V 机器。" },
      { en: "Diffusion models, code copilots, and protein folding all reuse the same trinity.", zh: "扩散模型、代码副驾驶、蛋白质折叠，皆复用同一三元。" },
    ],
    future: [
      { en: "Mixture-of-experts, mamba/SSM architectures, and neuromorphic chips all attempt to keep the trinity while trading one axis for compute or memory savings.", zh: "MoE、Mamba/SSM 架构、神经形态芯片，皆试图保留三元，同时以一轴换取算力或内存节省。" },
      { en: "Whoever finds the post-Transformer trinity wins the next decade.", zh: "谁找到后 Transformer 之三元，谁赢下一个十年。" },
    ],
    related: ["gpt", "intelligence", "universe"],
  },
  {
    slug: "gpt",
    group: "ai",
    groupLabel: { en: "Machines", zh: "机器" },
    subject: { en: "GPT", zh: "GPT" },
    glyph: "G",
    tagline: {
      en: "Generative. Pre-trained. Transformer. Three letters that rewrote a decade.",
      zh: "Generative · Pre-trained · Transformer——重写十年之三字。",
    },
    essence: {
      en:
        "GPT is the three-stage assembly line that built the era. First the Transformer — an architecture that can mix any context into any output. Then pre-training — staring at the world's text long enough to absorb its statistical shape. Then fine-tuning — being polished into a useful, aligned assistant by a much smaller, carefully chosen second pass. Skip any of the three and you do not get the system everyone is using. Together they are AI's industrial trinity.",
      zh:
        "GPT 是建造当代之三段流水线。先是 Transformer——可将任一上下文混入任一输出的架构；继而预训练——凝视世界之文本，直至吸收其统计形状；最后微调——经一次小得多的、精心挑选的二次过程，被打磨为有用、对齐的助手。任省其一，便不得众人所用之系统。三者，乃 AI 的工业三元。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Transformer", zh: "Transformer" }, glyph: "T",
        blurb: { en: "The architecture.", zh: "架构。" },
        detail: { en: "The truth of GPT is the model body itself: layers of attention and feed-forward blocks. The architecture is what allows arbitrary patterns to be expressible at all.", zh: "GPT 之真，即模型本体：层叠的注意力与前馈块。架构使任意模式皆可被表达。" } },
      { axis: "shan", name: { en: "Pre-trained", zh: "预训练" }, glyph: "P",
        blurb: { en: "The world-soak.", zh: "世界之浸。" },
        detail: { en: "Months of compute predicting the next token across the open web, books, code, conversation. Pre-training is the goodness axis because it gives the model a vast common-sense substrate to act in.", zh: "数月算力，预测开放网、书籍、代码、对话中的下一 token。预训练是善之轴，因为它赋予模型一片广阔的常识基底以行动。" } },
      { axis: "mei", name: { en: "Fine-tuning", zh: "微调" }, glyph: "F",
        blurb: { en: "The polish.", zh: "之磨。" },
        detail: { en: "Hundreds of millions of carefully labeled examples — RLHF, RLAIF, DPO — turn a general statistical machine into something useful, polite, and aesthetically aligned with humans.", zh: "亿级精标样本——RLHF、RLAIF、DPO——把一台通用统计机器变得有用、礼貌、在审美上与人类对齐。" } },
    ],
    history: [
      { era: "2018", title: { en: "GPT-1", zh: "GPT-1" },
        body: { en: "OpenAI ships a 117M-parameter Transformer pre-trained on books. The pattern is announced.", zh: "OpenAI 发布在书籍上预训练的 1.17 亿参数 Transformer。范式宣告。" } },
      { era: "2020", title: { en: "GPT-3", zh: "GPT-3" },
        body: { en: "Scale meets emergence. 175B parameters. The world realizes pre-training is the binding axis.", zh: "规模遭遇涌现。1750 亿参数。世界意识到预训练是约束之轴。" } },
      { era: "2022", title: { en: "ChatGPT", zh: "ChatGPT" },
        body: { en: "Fine-tuning makes the system humans actually want to talk to. The third axis closes the loop.", zh: "微调造出人类真正愿意与之交谈的系统。第三轴闭环。" } },
    ],
    applications: [
      { en: "Every modern frontier model — Claude, Gemini, Grok, DeepSeek — uses the same three-stage assembly. The competition is on the margins of each.", zh: "每个现代前沿模型——Claude、Gemini、Grok、DeepSeek——皆用同一三段流水线。竞争在每段的边际。" },
      { en: "Domain models (medicine, law, code) reuse stages 1 and 2 and replace stage 3.", zh: "领域模型（医、法、码）复用一与二，替换三。" },
    ],
    future: [
      { en: "Continual learning will erase the line between pre-training and fine-tuning. The trinity collapses into a continuous flow.", zh: "持续学习将抹除预训练与微调的界。三元塌缩为连续之流。" },
      { en: "Personal pre-training — models that ingest the lifetime of a single person — becomes a new product category.", zh: "个人预训练——把一个人一生纳入的模型——成为新产品类。" },
    ],
    related: ["transformer", "intelligence", "superhuman"],
  },

  // ─────────────────────────────────── CREATION
  {
    slug: "science",
    group: "creation",
    groupLabel: { en: "Creation", zh: "创造" },
    subject: { en: "Science", zh: "科学" },
    glyph: "科",
    tagline: {
      en: "Scientist asks. Inventor makes. Engineer scales.",
      zh: "科学家问。发明家造。工程师扩。",
    },
    essence: {
      en:
        "Science is a relay race run by three different kinds of mind. The scientist asks the truthful question — what is the case? The inventor produces the first working artifact — does this principle actually do anything? The engineer turns that artifact into a system the world can rely on. The same trinity recurs in every domain that produces real progress: ideas, prototypes, products.",
      zh:
        "科学是由三种不同心智参与的接力。科学家提出求真之问——「事情何如？」；发明家做出第一个可用之物——「此原理可行否？」；工程师把那一物变成世界可依赖的系统。在每一产生真实进步的领域，同一三元反复出现：想法、原型、产品。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Scientist", zh: "科学家" }, glyph: "学",
        blurb: { en: "Asks the truthful question.", zh: "提求真之问。" },
        detail: { en: "Curiosity machines. Scientists are temperamentally those who would rather be wrong on a real question than right on a fake one. The pure truth axis.", zh: "好奇之机器。科学家在性情上宁愿在真问题上错，也不愿在假问题上对。纯粹真之轴。" } },
      { axis: "shan", name: { en: "Inventor", zh: "发明家" }, glyph: "发",
        blurb: { en: "Makes the first thing that works.", zh: "造出第一个能用之物。" },
        detail: { en: "The bridge species. Inventors translate principle into proof. Edison's bulb is not new physics — it is the first proof that physics is good for something.", zh: "桥梁物种。发明家把原理翻译成证明。爱迪生的灯泡不是新物理——而是物理「派得上用场」的第一个证明。" } },
      { axis: "mei", name: { en: "Engineer", zh: "工程师" }, glyph: "工",
        blurb: { en: "Scales the thing the world can rely on.", zh: "扩展为世界可依赖之物。" },
        detail: { en: "The aesthetic axis of science. Engineers care about the second derivative — reliability, elegance, maintainability — and that care is what lets a discovery become infrastructure.", zh: "科学之审美之轴。工程师在意二阶导——可靠性、雅致、可维护性——正是这份在意，让发现得以成为基础设施。" } },
    ],
    history: [
      { era: "1600s", title: { en: "Royal Society", zh: "皇家学会" },
        body: { en: "The first deliberate institutional split between curiosity and craft. The three roles begin to diverge.", zh: "好奇与匠艺的首次有意制度化分离。三角色开始分化。" } },
      { era: "1879", title: { en: "Edison's lab", zh: "爱迪生的实验室" },
        body: { en: "The first inventor-led R&D organization. Invention becomes a profession.", zh: "首个由发明家领导的研发组织。发明成为一门职业。" } },
      { era: "Now", title: { en: "Bell Labs to OpenAI", zh: "从贝尔实验室到 OpenAI" },
        body: { en: "Frontier labs put scientist + inventor + engineer into a single team. The pace is the trinity's pace.", zh: "前沿实验室将科学家、发明家、工程师纳入单一团队。速度即三元之速度。" } },
    ],
    applications: [
      { en: "Audit any innovation lab on the trinity: which role is missing, which is glorified, which actually does the work?", zh: "以三元审视任一创新实验室：何角色缺失、何角色被神化、何角色实际工作？" },
      { en: "Universities are mostly scientists; startups are mostly inventors; big companies are mostly engineers. Progress is the rare full stack.", zh: "大学多科学家；创业多发明家；大公司多工程师。进步在罕见的完整堆栈。" },
    ],
    future: [
      { en: "AI takes over the engineering axis first, the inventor axis next, the scientist axis last. Humans concentrate at the question-asking edge.", zh: "AI 先接管工程之轴，继而发明之轴，最后科学家之轴。人类聚集于提问之缘。" },
      { en: "Self-driving labs collapse the three roles into a single feedback loop measured in minutes.", zh: "自驱动实验室把三角色压缩为以分钟为单位的反馈回路。" },
    ],
    related: ["enterprise", "intelligence", "art"],
  },
  {
    slug: "art",
    group: "creation",
    groupLabel: { en: "Creation", zh: "创造" },
    subject: { en: "Art", zh: "艺术" },
    glyph: "艺",
    tagline: {
      en: "Visual. Auditory. Interactive. Three doors into the same room.",
      zh: "视觉。听觉。交互。同一房间的三扇门。",
    },
    essence: {
      en:
        "Art is how humans make beauty knowable. There are three primary doors. Visual art is the door of the eye — line, color, form, image, sequence. Auditory art is the door of the ear — pitch, rhythm, timbre, story-in-time. Interactive art is the third door — games, software, performance — where the audience is no longer audience but co-author. Every aesthetic medium ever invented walks through one or two of the three; the future is media that walk through all three at once.",
      zh:
        "艺术是人类让美变得可知的方式。主要有三扇门。视觉艺术，是眼之门——线、色、形、像、序；听觉艺术，是耳之门——音、律、音色、时间中的故事；交互艺术，是第三扇门——游戏、软件、表演——观众不再是观众，而是共作者。被发明出的每一审美媒介，皆经一或二扇门；未来，乃同时穿三扇门之媒介。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Visual", zh: "视觉艺术" }, glyph: "视",
        blurb: { en: "The eye's door.", zh: "眼之门。" },
        detail: { en: "Painting, photography, film, design, generative imagery. The visual axis is the most expensive to make and the cheapest to consume — its leverage in modern attention economies is enormous.", zh: "绘画、摄影、电影、设计、生成图像。视觉之轴最贵于造、最廉于消——在现代注意力经济中其杠杆巨大。" } },
      { axis: "shan", name: { en: "Auditory", zh: "听觉艺术" }, glyph: "听",
        blurb: { en: "The ear's door.", zh: "耳之门。" },
        detail: { en: "Music, podcast, voice, ambient. Sound is the most emotionally direct medium — it bypasses cognition and reaches the body. The goodness axis of art is the one that calms or stirs whole crowds.", zh: "音乐、播客、人声、环境声。声音是情绪最直接的媒介——它绕过认知抵达身体。艺术善之轴，即能安抚或撼动整群之人。" } },
      { axis: "mei", name: { en: "Interactive / UX", zh: "用户交互" }, glyph: "互",
        blurb: { en: "The audience as author.", zh: "观众即作者。" },
        detail: { en: "Games, websites, software, immersive installations. Interactive art is the youngest of the three and the only one in which the work is finished by being used.", zh: "游戏、网站、软件、沉浸式装置。交互艺术是三者中最年轻的，亦是唯一一种「被使用方算完成」的艺术。" } },
    ],
    history: [
      { era: "Cave paintings", title: { en: "Visual first", zh: "视觉为先" },
        body: { en: "The eye's door was the first one humans walked through deliberately.", zh: "眼之门，是人类首先有意走过的那一扇。" } },
      { era: "Antiquity", title: { en: "Music in temples", zh: "庙宇中的音乐" },
        body: { en: "The ear's door is opened to coordinate crowds, ritual, war, mourning.", zh: "耳之门为协调人群、仪式、战争、悲伤而开。" } },
      { era: "2000s", title: { en: "Software as art", zh: "软件即艺术" },
        body: { en: "Games, websites, and apps make interactivity the dominant aesthetic medium of the new century.", zh: "游戏、网站、应用，使交互成为新世纪的主导审美媒介。" } },
    ],
    applications: [
      { en: "Brand systems should design for all three doors, not just visual.", zh: "品牌系统应为三扇门皆设计，而非只视觉。" },
      { en: "Education absorbs through all three; lectures that use only one fail predictably.", zh: "教育经三门皆吸收；仅用一门之讲座，注定低效。" },
    ],
    future: [
      { en: "Generative AI collapses the cost of all three media. The bottleneck shifts from production to taste.", zh: "生成式 AI 把三种媒介的成本同时压塌。瓶颈由制作移至品味。" },
      { en: "Mixed reality stitches the three doors into a single experiential room.", zh: "混合现实把三扇门缝合为单一体验房间。" },
    ],
    related: ["science", "civilization", "gpt"],
  },

  // ─────────────────────────────────── WEB3
  {
    slug: "blockchain",
    group: "web3",
    groupLabel: { en: "Web3", zh: "链上" },
    subject: { en: "Blockchain", zh: "区块链" },
    glyph: "链",
    tagline: {
      en: "Token, Contract, Value — the three primitives of the trust machine.",
      zh: "Token、Contract、Value——信任机器的三原语。",
    },
    essence: {
      en:
        "A blockchain is a machine for making promises that strangers can rely on. It does this with three primitives. Tokens are the truth — verifiable, scarce, transferable accounting units that say what is owned. Contracts are the goodness — code that executes promises without a human in the loop. Value is the beauty — the emergent property of a system in which any token can plug into any contract and create new arrangements. Together, the three are how civilization is learning to coordinate without permission.",
      zh:
        "区块链是一种让陌生人之间的承诺可被信赖的机器。它以三原语完成此事。Token，乃真——可验证、稀缺、可转让的会计单位，述说所有权之归属；Contract，乃善——无须人工在环即可执行承诺的代码；Value，乃美——任一 token 可接入任一 contract 而生新组合之系统的涌现性质。三者合一，乃文明在无许可中学会协调之方式。",
    },
    pillars: [
      { axis: "zhen", name: { en: "Token", zh: "Token" }, glyph: "币",
        blurb: { en: "Verifiable unit.", zh: "可验之单位。" },
        detail: { en: "The truth axis: an entry whose authenticity any node can check without trusting any single party. ERC-20, ERC-721, native gas tokens — all are variations on the same primitive.", zh: "真之轴：任一节点无须信任任一方即可验证其真伪的条目。ERC-20、ERC-721、原生 gas token——皆是同一原语之变体。" } },
      { axis: "shan", name: { en: "Contract", zh: "Contract" }, glyph: "约",
        blurb: { en: "Code as promise.", zh: "代码即承诺。" },
        detail: { en: "The goodness axis: a deterministic agreement that executes whether or not the parties trust each other. Smart contracts are how ethical computation enters the trust machine.", zh: "善之轴：一份不论双方是否信任皆会执行的确定性协议。智能合约是伦理化计算进入信任机器的方式。" } },
      { axis: "mei", name: { en: "Value", zh: "Value" }, glyph: "值",
        blurb: { en: "Emergent composability.", zh: "涌现之组合性。" },
        detail: { en: "When tokens and contracts are open standards, new arrangements compose for free. Value is the beauty axis: the unpredictable elegance of a system in which any piece can fit any other.", zh: "当 token 与 contract 皆为开放标准，新组合便免费组装。Value 即美之轴：任一件可契任一件之系统的不可预测之雅致。" } },
    ],
    history: [
      { era: "2008", title: { en: "Bitcoin", zh: "比特币" },
        body: { en: "Token + minimal contract. The truth axis is proved at planetary scale; goodness is hard-coded; value emerges.", zh: "Token + 最小合约。真之轴在行星尺度被证明；善被硬编码；价值涌现。" } },
      { era: "2015", title: { en: "Ethereum", zh: "以太坊" },
        body: { en: "Contract becomes general-purpose. The trinity is fully programmable for the first time.", zh: "Contract 变得通用。三元首次完全可编程。" } },
      { era: "Now", title: { en: "ZK and rollups", zh: "ZK 与 Rollup" },
        body: { en: "Zero-knowledge proofs let the three axes be expressed privately, at scale. The trinity becomes invisible infrastructure.", zh: "零知识证明使三轴可在规模上私密表达。三元成为隐形基础设施。" } },
    ],
    applications: [
      { en: "DeFi composes contracts and tokens to recreate every financial primitive without intermediaries.", zh: "DeFi 组合 contract 与 token，在无中介下重建每一金融原语。" },
      { en: "NFTs apply the trinity to identity and provenance — the visual / cultural axis on-chain.", zh: "NFT 将三元应用于身份与溯源——链上之视觉/文化轴。" },
      { en: "On-chain governance turns nations and DAOs into the same primitive.", zh: "链上治理把国家与 DAO 化为同一原语。" },
    ],
    future: [
      { en: "Account abstraction and intent-based wallets hide the three primitives behind everyday verbs.", zh: "账户抽象与意图钱包，将三原语隐于日常动词之后。" },
      { en: "Programmable nations: the boundary between government, enterprise, and chain dissolves.", zh: "可编程国家：政府、企业、链之间的界限消融。" },
    ],
    related: ["government", "civilization", "gpt"],
  },
];

export function getConcept(slug: string): Concept | undefined {
  return CONCEPTS.find((c) => c.slug === slug);
}
