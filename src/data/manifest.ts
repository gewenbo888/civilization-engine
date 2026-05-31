import { Bi } from "../components/lang";

/* ============================================================
   CIVILIZATION ENGINE — MANIFEST
   The canonical registry of 8 layers × 10 engines = 80 nodes.
   IDs here are stable and referenced by the knowledge graph,
   the cross-layer relationships, and the per-layer detail files.
   `live` points to an existing Psyverse engine site where one exists;
   otherwise the engine is a conceptual node within this map.
   ============================================================ */

export type LayerId =
  | "reality" | "life" | "intelligence" | "digital"
  | "technology" | "society" | "civilization" | "future";

export type EngineStub = {
  id: string;
  layer: LayerId;
  name: Bi;
  live?: string; // full https URL to an existing Psyverse site
};

export type LayerMeta = {
  id: LayerId;
  index: number;
  name: Bi;
  roman: string;        // "I".."VIII"
  coreQuestion: Bi;
  color: string;        // hex, layer accent
  blurb: Bi;
};

export const LAYERS: LayerMeta[] = [
  {
    id: "reality", index: 1, roman: "I",
    name: { en: "Reality", zh: "现实" },
    coreQuestion: { en: "What is reality made of?", zh: "现实由什么构成？" },
    color: "#8b6cf0",
    blurb: { en: "The substrate beneath everything — matter, energy, information, space-time, and the laws that bind them.", zh: "万物之下的基底——物质、能量、信息、时空，以及约束它们的定律。" },
  },
  {
    id: "life", index: 2, roman: "II",
    name: { en: "Life", zh: "生命" },
    coreQuestion: { en: "How does life emerge from matter?", zh: "生命如何从物质中涌现？" },
    color: "#34d399",
    blurb: { en: "The improbable jump from chemistry to metabolism, perception, mind, and the will to keep existing.", zh: "从化学到代谢、知觉、心灵，以及『继续存在』之意志的那次不可能的跃迁。" },
  },
  {
    id: "intelligence", index: 3, roman: "III",
    name: { en: "Intelligence", zh: "智能" },
    coreQuestion: { en: "What is intelligence?", zh: "什么是智能？" },
    color: "#22d3ee",
    blurb: { en: "Pattern, prediction, and agency — biological or artificial — and the road from statistics to mind.", zh: "模式、预测与能动性——无论生物还是人工——以及从统计通往心灵的道路。" },
  },
  {
    id: "digital", index: 4, roman: "IV",
    name: { en: "Digital Civilization", zh: "数字文明" },
    coreQuestion: { en: "How does civilization evolve in digital space?", zh: "文明如何在数字空间中演化？" },
    color: "#6488ff",
    blurb: { en: "Identity, money, trust, and nationhood reconstituted in a substrate of bits, networks, and cryptography.", zh: "在比特、网络与密码学的基底上，重构身份、货币、信任与国家。" },
  },
  {
    id: "technology", index: 5, roman: "V",
    name: { en: "Technology", zh: "技术" },
    coreQuestion: { en: "How does intelligence reshape matter?", zh: "智能如何重塑物质？" },
    color: "#fb923c",
    blurb: { en: "The toolmaking layer — chips, robots, materials, energy, and machines that build machines.", zh: "造物的一层——芯片、机器人、材料、能源，以及制造机器的机器。" },
  },
  {
    id: "society", index: 6, roman: "VI",
    name: { en: "Society", zh: "社会" },
    coreQuestion: { en: "How should humans organize themselves?", zh: "人类应如何组织自身？" },
    color: "#fb7185",
    blurb: { en: "Coordination at scale — wealth, demand, law, rights, and the rules that turn crowds into civilizations.", zh: "大规模的协调——财富、需求、法律、权利，以及把人群变成文明的规则。" },
  },
  {
    id: "civilization", index: 7, roman: "VII",
    name: { en: "Civilization", zh: "文明" },
    coreQuestion: { en: "How do civilizations evolve?", zh: "文明如何演化？" },
    color: "#e879f9",
    blurb: { en: "The deep history of how cultures, writing, trade, and frontiers compounded into civilizations.", zh: "文化、文字、贸易与边疆如何复利累积为文明的深层历史。" },
  },
  {
    id: "future", index: 8, roman: "VIII",
    name: { en: "Future", zh: "未来" },
    coreQuestion: { en: "What comes next?", zh: "接下来是什么？" },
    color: "#e8c24a",
    blurb: { en: "The next layers of the same system — planetary operations, posthuman minds, and a civilization operating system.", zh: "同一系统的下一批层级——行星运营、后人类心智，以及一套文明操作系统。" },
  },
];

export const ENGINE_STUBS: EngineStub[] = [
  // ── LAYER 1 · REALITY ──
  { id: "matter-engine",            layer: "reality", name: { en: "Matter Engine", zh: "物质引擎" },           live: "https://matter-engine.psyverse.fun" },
  { id: "energy-engine",            layer: "reality", name: { en: "Energy Engine", zh: "能量引擎" },           live: "https://energy-engine.psyverse.fun" },
  { id: "information-engine",       layer: "reality", name: { en: "Information Engine", zh: "信息引擎" },       live: "https://information-engine.psyverse.fun" },
  { id: "spacetime-engine",         layer: "reality", name: { en: "Space-Time Engine", zh: "时空引擎" },        live: "https://spacetime-engine.psyverse.fun" },
  { id: "gravity-engine",           layer: "reality", name: { en: "Gravity Engine", zh: "引力引擎" },           live: "https://gravity-engine.psyverse.fun" },
  { id: "entropy-engine",           layer: "reality", name: { en: "Entropy Engine", zh: "熵引擎" },             live: "https://entropy.psyverse.fun" },
  { id: "quantum-engine",           layer: "reality", name: { en: "Quantum Engine", zh: "量子引擎" },           live: "https://quantum-reality.psyverse.fun" },
  { id: "cosmos-engine",            layer: "reality", name: { en: "Cosmos Engine", zh: "宇宙引擎" } },
  { id: "higher-dimension-engine",  layer: "reality", name: { en: "Higher Dimension Engine", zh: "高维引擎" },  live: "https://eleven-dimensions.psyverse.fun" },
  { id: "time-travel-engine",       layer: "reality", name: { en: "Time Travel Engine", zh: "时间旅行引擎" },   live: "https://time-travel.psyverse.fun" },

  // ── LAYER 2 · LIFE ──
  { id: "life-engine",              layer: "life", name: { en: "Life Engine", zh: "生命引擎" },               live: "https://essence-of-life.psyverse.fun" },
  { id: "consciousness-engine",     layer: "life", name: { en: "Consciousness Engine", zh: "意识引擎" },       live: "https://consciousness.psyverse.fun" },
  { id: "perception-engine",        layer: "life", name: { en: "Perception Engine", zh: "知觉引擎" },          live: "https://sensory-os.psyverse.fun" },
  { id: "intelligence-bio-engine",  layer: "life", name: { en: "Intelligence Engine", zh: "智力引擎" } },
  { id: "imagination-engine",       layer: "life", name: { en: "Imagination Engine", zh: "想象引擎" },         live: "https://imagination-engine.psyverse.fun" },
  { id: "creativity-engine",        layer: "life", name: { en: "Creativity Engine", zh: "创造力引擎" },        live: "https://creativity-engine.psyverse.fun" },
  { id: "happiness-engine",         layer: "life", name: { en: "Happiness Engine", zh: "幸福引擎" },           live: "https://happiness-engine.psyverse.fun" },
  { id: "health-engine",            layer: "life", name: { en: "Health Engine", zh: "健康引擎" },             live: "https://health-engine.psyverse.fun" },
  { id: "immortality-engine",       layer: "life", name: { en: "Immortality Engine", zh: "永生引擎" },         live: "https://immortality-engine.psyverse.fun" },
  { id: "gene-editing-engine",      layer: "life", name: { en: "Gene Editing Engine", zh: "基因编辑引擎" },     live: "https://gene-editing-engine.psyverse.fun" },

  // ── LAYER 3 · INTELLIGENCE ──
  { id: "ai-engine",                layer: "intelligence", name: { en: "AI Engine", zh: "人工智能引擎" },        live: "https://ai-universe.psyverse.fun" },
  { id: "llm-engine",               layer: "intelligence", name: { en: "LLM Engine", zh: "大语言模型引擎" },     live: "https://llms.psyverse.fun" },
  { id: "statistical-intelligence-engine", layer: "intelligence", name: { en: "Statistical Intelligence Engine", zh: "统计智能引擎" } },
  { id: "world-model-engine",       layer: "intelligence", name: { en: "World Model Engine", zh: "世界模型引擎" } },
  { id: "agent-civilization-engine", layer: "intelligence", name: { en: "Agent Civilization Engine", zh: "智能体文明引擎" }, live: "https://autonomous-software-civilization.psyverse.fun" },
  { id: "reinforcement-learning-engine", layer: "intelligence", name: { en: "Reinforcement Learning Engine", zh: "强化学习引擎" } },
  { id: "symbolic-connectionist-engine", layer: "intelligence", name: { en: "Symbolic vs Connectionist Engine", zh: "符号主义与联结主义引擎" } },
  { id: "agi-engine",               layer: "intelligence", name: { en: "AGI Engine", zh: "通用人工智能引擎" },   live: "https://agi.psyverse.fun" },
  { id: "superintelligence-engine", layer: "intelligence", name: { en: "Superintelligence Engine", zh: "超级智能引擎" } },
  { id: "machine-consciousness-engine", layer: "intelligence", name: { en: "Machine Consciousness Engine", zh: "机器意识引擎" } },

  // ── LAYER 4 · DIGITAL CIVILIZATION ──
  { id: "virtual-reality-engine",   layer: "digital", name: { en: "Virtual Reality Engine", zh: "虚拟现实引擎" }, live: "https://vr-engine.psyverse.fun" },
  { id: "bci-engine",               layer: "digital", name: { en: "Brain-Computer Interface Engine", zh: "脑机接口引擎" }, live: "https://bci-engine.psyverse.fun" },
  { id: "digital-identity-engine",  layer: "digital", name: { en: "Digital Identity Engine", zh: "数字身份引擎" } },
  { id: "digital-physical-reality-engine", layer: "digital", name: { en: "Digital-Physical Reality Engine", zh: "数实融合引擎" } },
  { id: "web3-engine",              layer: "digital", name: { en: "Web3 Engine", zh: "Web3 引擎" },             live: "https://blockchain-atlas.psyverse.fun" },
  { id: "privacy-engine",           layer: "digital", name: { en: "Privacy Engine", zh: "隐私引擎" },           live: "https://privacy.psyverse.fun" },
  { id: "psy-protocol-engine",      layer: "digital", name: { en: "Psy Protocol Engine", zh: "Psy 协议引擎" },  live: "https://psy.psyverse.fun" },
  { id: "money-engine",             layer: "digital", name: { en: "Money Engine", zh: "货币引擎" } },
  { id: "digital-nation-engine",    layer: "digital", name: { en: "Digital Nation Engine", zh: "数字国家引擎" } },
  { id: "metaverse-engine",         layer: "digital", name: { en: "Metaverse Engine", zh: "元宇宙引擎" } },

  // ── LAYER 5 · TECHNOLOGY ──
  { id: "chip-engine",              layer: "technology", name: { en: "Chip Engine", zh: "芯片引擎" },           live: "https://chip-war-atlas.psyverse.fun" },
  { id: "semiconductor-civilization-engine", layer: "technology", name: { en: "Semiconductor Civilization Engine", zh: "半导体文明引擎" } },
  { id: "autonomous-mobility-engine", layer: "technology", name: { en: "Autonomous Mobility Engine", zh: "自动驾驶引擎" }, live: "https://av.psyverse.fun" },
  { id: "humanoid-robotics-engine", layer: "technology", name: { en: "Humanoid Robotics Engine", zh: "人形机器人引擎" }, live: "https://humanoids.psyverse.fun" },
  { id: "additive-manufacturing-engine", layer: "technology", name: { en: "Additive Manufacturing Engine", zh: "增材制造引擎" }, live: "https://additive-manufacturing.psyverse.fun" },
  { id: "materials-engine",         layer: "technology", name: { en: "Materials Engine", zh: "材料引擎" },       live: "https://global-materials-graph.psyverse.fun" },
  { id: "energy-revolution-engine", layer: "technology", name: { en: "Energy Revolution Engine", zh: "能源革命引擎" } },
  { id: "fusion-engine",            layer: "technology", name: { en: "Fusion Engine", zh: "核聚变引擎" },        live: "https://fusion-os.psyverse.fun" },
  { id: "carbon-capture-engine",    layer: "technology", name: { en: "Carbon Capture Engine", zh: "碳捕获引擎" }, live: "https://carbon-capture-engine.psyverse.fun" },
  { id: "space-industry-engine",    layer: "technology", name: { en: "Space Industry Engine", zh: "太空工业引擎" } },

  // ── LAYER 6 · SOCIETY ──
  { id: "wealth-engine",            layer: "society", name: { en: "Wealth Engine", zh: "财富引擎" },            live: "https://wealth-engine.psyverse.fun" },
  { id: "product-engine",           layer: "society", name: { en: "Product Engine", zh: "产品引擎" },           live: "https://product-engine.psyverse.fun" },
  { id: "demand-engine",            layer: "society", name: { en: "Demand Engine", zh: "需求引擎" },            live: "https://need-engine.psyverse.fun" },
  { id: "trend-engine",             layer: "society", name: { en: "Trend Engine", zh: "趋势引擎" },             live: "https://trend-engine.psyverse.fun" },
  { id: "equality-engine",          layer: "society", name: { en: "Equality Engine", zh: "平等引擎" },          live: "https://equality-engine.psyverse.fun" },
  { id: "rule-of-law-engine",       layer: "society", name: { en: "Rule of Law Engine", zh: "法治引擎" },        live: "https://rule-of-law-engine.psyverse.fun" },
  { id: "human-rights-engine",      layer: "society", name: { en: "Human Rights Engine", zh: "人权引擎" },       live: "https://human-rights-engine.psyverse.fun" },
  { id: "democracy-engine",         layer: "society", name: { en: "Democracy Engine", zh: "民主引擎" },          live: "https://democracy-engine.psyverse.fun" },
  { id: "universal-compassion-engine", layer: "society", name: { en: "Universal Compassion Engine", zh: "普世慈悲引擎" }, live: "https://universal-love-engine.psyverse.fun" },
  { id: "public-service-engine",    layer: "society", name: { en: "Public Service Engine", zh: "公共服务引擎" }, live: "https://service-engine.psyverse.fun" },

  // ── LAYER 7 · CIVILIZATION ──
  { id: "confucian-civilization-engine", layer: "civilization", name: { en: "Confucian Civilization Engine", zh: "儒家文明引擎" } },
  { id: "clan-civilization-engine", layer: "civilization", name: { en: "Clan Civilization Engine", zh: "宗族文明引擎" }, live: "https://clan-civilization.psyverse.fun" },
  { id: "chinese-writing-engine",   layer: "civilization", name: { en: "Chinese Writing Engine", zh: "汉字引擎" },       live: "https://hanzi-genesis.psyverse.fun" },
  { id: "miletus-engine",           layer: "civilization", name: { en: "Miletus Engine", zh: "米利都引擎" },             live: "https://miletus-engine.psyverse.fun" },
  { id: "origins-of-technology-engine", layer: "civilization", name: { en: "Origins of Technology Engine", zh: "技术起源引擎" }, live: "https://origins-of-technology.psyverse.fun" },
  { id: "northeast-renaissance-engine", layer: "civilization", name: { en: "Northeast Renaissance Engine", zh: "东北文艺复兴引擎" }, live: "https://dongbei-renaissance.psyverse.fun" },
  { id: "merchant-civilization-engine", layer: "civilization", name: { en: "Merchant Civilization Engine", zh: "商帮文明引擎" }, live: "https://mountain-merchants.psyverse.fun" },
  { id: "frontier-civilization-engine", layer: "civilization", name: { en: "Frontier Civilization Engine", zh: "边疆文明引擎" }, live: "https://frontier-garrisons.psyverse.fun" },
  { id: "port-civilization-engine", layer: "civilization", name: { en: "Port Civilization Engine", zh: "口岸文明引擎" }, live: "https://pacific-rim-ports.psyverse.fun" },
  { id: "ideas-transmission-engine", layer: "civilization", name: { en: "Ideas Transmission Engine", zh: "观念传播引擎" }, live: "https://idea-evolution.psyverse.fun" },

  // ── LAYER 8 · FUTURE ──
  { id: "space-colonization-engine", layer: "future", name: { en: "Space Colonization Engine", zh: "太空殖民引擎" } },
  { id: "planetary-operations-engine", layer: "future", name: { en: "Planetary Operations Engine", zh: "行星运营引擎" }, live: "https://planetary-engine.psyverse.fun" },
  { id: "vertical-agriculture-engine", layer: "future", name: { en: "Vertical Agriculture Engine", zh: "垂直农业引擎" }, live: "https://vertical-farming-engine.psyverse.fun" },
  { id: "posthuman-civilization-engine", layer: "future", name: { en: "Posthuman Civilization Engine", zh: "后人类文明引擎" } },
  { id: "digital-immortality-engine", layer: "future", name: { en: "Digital Immortality Engine", zh: "数字永生引擎" } },
  { id: "collective-consciousness-engine", layer: "future", name: { en: "Collective Consciousness Engine", zh: "集体意识引擎" } },
  { id: "super-platform-engine",    layer: "future", name: { en: "Super Platform Engine", zh: "超级平台引擎" } },
  { id: "civilization-os-engine",   layer: "future", name: { en: "Civilization OS Engine", zh: "文明操作系统引擎" }, live: "https://civilization-os.psyverse.fun" },
  { id: "unified-civilization-theory-engine", layer: "future", name: { en: "Unified Civilization Theory Engine", zh: "统一文明理论引擎" } },
  { id: "future-of-humanity-engine", layer: "future", name: { en: "Future of Humanity Engine", zh: "人类未来引擎" }, live: "https://human-future-atlas.psyverse.fun" },
];

export const LAYER_BY_ID: Record<LayerId, LayerMeta> =
  Object.fromEntries(LAYERS.map((l) => [l.id, l])) as Record<LayerId, LayerMeta>;
