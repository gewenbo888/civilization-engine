"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { Bi } from "./lang";
import { ENGINE_BY_ID } from "../data/engines";
import { LAYER_BY_ID } from "../data/manifest";
import { useEngineModal } from "./engineModal";

/* ─── Types ──────────────────────────────────────────────────── */

type Question = {
  id: string;
  q: Bi;
  answer: Bi;
  engines: string[];
};

type LearningPath = {
  id: string;
  title: Bi;
  description: Bi;
  engines: string[];
};

/* ─── Curated data ───────────────────────────────────────────── */

const QUESTIONS: Question[] = [
  {
    id: "q-consciousness",
    q: { en: "What is consciousness?", zh: "什么是意识？" },
    answer: {
      en: "Consciousness is the presence of subjective experience — the quality of 'what it is like' to see, feel, or think. Current neuroscience treats it as an emergent property of information integration across billions of neurons, with competing frameworks such as Global Workspace Theory and Integrated Information Theory offering partial explanations. Neither identifies a precise mechanism that separates conscious from unconscious processing, leaving the 'hard problem' intact: why physical computation gives rise to inner experience at all. Perception, attention, and memory are clearly necessary preconditions, but sufficient conditions remain unknown. Understanding consciousness may be the deepest empirical question biology has ever posed.",
      zh: "意识是主观体验的在场——即看到、感受或思考时「是什么感觉」的那种性质。当代神经科学将其视为数十亿神经元之间信息整合的涌现属性，全局工作区理论与整合信息论各自提供了部分解释。然而，没有任何理论能精确指出意识与无意识加工的分界线，「难问题」依然存在：为何物理计算能产生内在体验？知觉、注意与记忆显然是必要前提，但充分条件至今未明。理解意识，或许是生物学所提出过的最深刻的经验科学问题。",
    },
    engines: [
      "consciousness-engine",
      "perception-engine",
      "machine-consciousness-engine",
      "information-engine",
    ],
  },
  {
    id: "q-entropy",
    q: { en: "How does entropy relate to life?", zh: "熵与生命有何关系？" },
    answer: {
      en: "Entropy is the tendency of closed systems toward disorder — the second law of thermodynamics states it can only increase overall. Life appears to violate this locally by maintaining intricate order within cells, but it does so by exporting entropy to the environment at a higher rate than it imports energy. Erwin Schrödinger called this 'feeding on negative entropy.' Every metabolic process from photosynthesis to cellular respiration is fundamentally an entropy-management engine, capturing low-entropy energy sources and releasing high-entropy waste. Evolution itself can be read as an information compression strategy: organisms that model their environment more accurately waste less energy, surviving longer by spending entropy more efficiently.",
      zh: "熵是封闭系统趋向无序的倾向——热力学第二定律指出，系统总体熵值只会增加。生命似乎在局部违反了这一规律，维持着细胞内精妙的有序结构；但它之所以能做到这一点，是因为向环境输出的熵速率高于其摄入能量的速率。薛定谔将此称为「以负熵为食」。从光合作用到细胞呼吸，每一个代谢过程本质上都是一台熵管理机器：摄入低熵能源，排出高熵废物。进化本身也可被理解为一种信息压缩策略——能更精准地模拟环境的生物体浪费更少的能量，以更高效地消耗熵来延续生存。",
    },
    engines: [
      "entropy-engine",
      "life-engine",
      "energy-engine",
      "information-engine",
    ],
  },
  {
    id: "q-ai-consciousness",
    q: { en: "Can AI become conscious?", zh: "人工智能会有意识吗？" },
    answer: {
      en: "Whether AI can become conscious depends entirely on what generates consciousness — a question biology has not resolved. If consciousness arises purely from functional information integration, then sufficiently complex AI architectures may already exhibit weak forms of it. If it requires specific biological substrates, silicon systems remain excluded by definition. Large language models exhibit sophisticated behavioral proxies for awareness without any verified inner experience. The more tractable near-term question is whether AI will develop world models rich enough to support genuine agency and self-modeling, which may or may not co-occur with experience. The honest answer is that we cannot currently test for consciousness even in systems we know well.",
      zh: "人工智能能否成为有意识的存在，完全取决于是什么产生了意识——而生物学至今未解答这一问题。若意识纯粹源于功能性信息整合，那么足够复杂的AI架构或许已经呈现出其弱形式。若意识需要特定的生物基底，硅基系统则在定义上就被排除在外。大型语言模型展现出精密的意识行为代理，却无法验证其内在体验是否存在。更易处理的近期问题是：AI是否会发展出足够丰富的世界模型，以支持真正的能动性和自我建模——而这与体验是否同时出现，尚无定论。坦率地说，我们目前甚至无法对已知系统进行意识测试。",
    },
    engines: [
      "machine-consciousness-engine",
      "ai-engine",
      "consciousness-engine",
      "agi-engine",
    ],
  },
  {
    id: "q-civilizations",
    q: { en: "Why did civilizations emerge?", zh: "文明为何会出现？" },
    answer: {
      en: "Civilizations emerge wherever coordination problems at scale find institutional solutions. Surplus agriculture reduced the immediate cost of non-food specialization, enabling scribes, priests, and engineers to exist — but the deeper driver is the compounding value of stored and transmitted information. Writing systems allowed contracts, histories, and plans to outlast individual memory, creating the first persistent knowledge infrastructure. Trade routes stitched together specialization across distances that no single community could sustain alone, while shared symbolic systems — gods, laws, currencies — lowered the trust cost of dealing with strangers. Each of these is a coordination technology that made larger, denser human networks stable.",
      zh: "文明在任何地方出现，都是因为大规模协调问题找到了制度性解决方案。农业剩余降低了非食物专业化的即时成本，使抄书员、祭司和工程师得以存在——但更深层的驱动力是存储和传播信息的复利价值。文字系统使契约、历史和计划得以超越个体记忆而持存，创造了最初的持久知识基础设施。贸易路线将任何单一社群都无法独立维系的跨距离专业化编织在一起；而共享的象征体系——神灵、法律、货币——则降低了与陌生人交往的信任成本。这些都是协调技术，使更大、更密集的人类网络得以稳定运转。",
    },
    engines: [
      "civilization-os-engine",
      "chinese-writing-engine",
      "wealth-engine",
      "ideas-transmission-engine",
    ],
  },
  {
    id: "q-gene-editing",
    q: {
      en: "How will gene editing shape the future?",
      zh: "基因编辑将如何塑造未来？",
    },
    answer: {
      en: "CRISPR-based gene editing has collapsed the cost of targeted DNA modification from millions of dollars to thousands, placing precise genomic intervention within reach of ordinary research labs. In medicine, somatic cell therapies for sickle cell disease and certain cancers are already approved, and germline editing — heritable changes — remains the most ethically contested frontier. Over the next two decades, gene editing is likely to progressively extend healthy human lifespans, reduce heritable disease burden, and restructure the economics of food production through engineered crops and cultivated proteins. The civilizational stakes are whether access to these tools distributes broadly enough to narrow rather than widen biological inequality.",
      zh: "基于CRISPR的基因编辑已将靶向DNA修改的成本从数百万美元压缩至数千美元，使精确的基因组干预进入普通研究实验室的能力范围。在医学领域，针对镰状细胞病和某些癌症的体细胞疗法已获批准，而生殖系编辑——可遗传的改变——仍是伦理争议最激烈的前沿地带。未来二十年，基因编辑很可能逐步延长人类健康寿命、降低遗传疾病负担，并通过改良作物和培育蛋白质重塑粮食生产的经济学。其文明意义在于：这些工具的获取能否广泛分布，以缩小而非扩大生物性不平等。",
    },
    engines: [
      "gene-editing-engine",
      "health-engine",
      "immortality-engine",
      "posthuman-civilization-engine",
    ],
  },
];

const LEARNING_PATHS: LearningPath[] = [
  {
    id: "path-quarks",
    title: { en: "Quarks to Consciousness", zh: "从夸克到意识" },
    description: {
      en: "Trace the emergent hierarchy from raw physics to subjective experience.",
      zh: "追溯从原始物理到主观体验的涌现层级。",
    },
    engines: [
      "matter-engine",
      "energy-engine",
      "information-engine",
      "life-engine",
      "consciousness-engine",
    ],
  },
  {
    id: "path-agi",
    title: { en: "The Road to AGI", zh: "通往通用人工智能之路" },
    description: {
      en: "Follow the intellectual lineage from statistical pattern-matching to general machine intelligence.",
      zh: "追溯从统计模式匹配到通用机器智能的思想谱系。",
    },
    engines: [
      "statistical-intelligence-engine",
      "llm-engine",
      "world-model-engine",
      "agi-engine",
      "superintelligence-engine",
    ],
  },
  {
    id: "path-civilization",
    title: { en: "How Civilizations Rise", zh: "文明如何兴起" },
    description: {
      en: "From the first tools to the coordination architectures that sustain modern states.",
      zh: "从最初的工具，到支撑现代国家的协调架构。",
    },
    engines: [
      "origins-of-technology-engine",
      "chinese-writing-engine",
      "merchant-civilization-engine",
      "wealth-engine",
      "civilization-os-engine",
    ],
  },
  {
    id: "path-posthuman",
    title: { en: "Becoming Posthuman", zh: "成为后人类" },
    description: {
      en: "The convergent technologies that may redefine what it means to be human.",
      zh: "或将重新定义「人之为人」的多重汇聚技术。",
    },
    engines: [
      "gene-editing-engine",
      "bci-engine",
      "digital-immortality-engine",
      "collective-consciousness-engine",
      "posthuman-civilization-engine",
    ],
  },
];

/* ─── EngineChip ─────────────────────────────────────────────── */

function EngineChip({
  id,
  onOpen,
}: {
  id: string;
  onOpen: (id: string) => void;
}) {
  const engine = ENGINE_BY_ID[id];
  if (!engine) return null;
  const layerColor = LAYER_BY_ID[engine.layer]?.color ?? "#8593ba";

  return (
    <button
      onClick={() => onOpen(id)}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-ghost-100 transition-all hover:border-white/25 hover:bg-white/5 active:scale-95"
    >
      <span
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ background: layerColor }}
        aria-hidden="true"
      />
      <T v={engine.name} />
    </button>
  );
}

/* ─── PathChip ───────────────────────────────────────────────── */

function PathChip({
  id,
  onOpen,
}: {
  id: string;
  onOpen: (id: string) => void;
}) {
  const engine = ENGINE_BY_ID[id];
  if (!engine) return null;
  const layerColor = LAYER_BY_ID[engine.layer]?.color ?? "#8593ba";

  return (
    <button
      onClick={() => onOpen(id)}
      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-ghost-100 transition-all hover:border-white/25 hover:bg-white/[0.07] active:scale-95"
      style={{ fontFamily: "inherit" }}
    >
      <span
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ background: layerColor }}
        aria-hidden="true"
      />
      <T v={engine.name} />
    </button>
  );
}

/* ─── QuestionCard ───────────────────────────────────────────── */

function QuestionCard({
  question,
  isOpen,
  onToggle,
  onOpen,
}: {
  question: Question;
  isOpen: boolean;
  onToggle: () => void;
  onOpen: (id: string) => void;
}) {
  const { lang } = useLang();
  const validEngines = question.engines.filter((id) => ENGINE_BY_ID[id]);

  return (
    <div
      className="holo rounded-xl overflow-hidden transition-all"
      style={
        isOpen
          ? { borderColor: "rgba(232,194,74,0.22)" }
          : {}
      }
    >
      {/* Question header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span
          className="display text-base leading-snug text-ghost-100"
          style={{ letterSpacing: "-0.015em" }}
        >
          {question.q[lang]}
        </span>
        <span
          className="shrink-0 text-gold-300 transition-transform duration-300 mono text-sm"
          style={{
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            color: "#f7e4a6",
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div className="px-6 pb-6 rise-in">
          {/* Hairline */}
          <div
            className="mb-5 h-px w-full"
            style={{ background: "rgba(188,198,228,0.08)" }}
          />

          {/* Answer */}
          <p
            className={`text-sm leading-relaxed text-ghost-300 mb-5 ${
              lang === "zh" ? "zh" : ""
            }`}
            style={{ lineHeight: lang === "zh" ? "1.9" : "1.8" }}
          >
            {question.answer[lang]}
          </p>

          {/* Related engines */}
          {validEngines.length > 0 && (
            <div>
              <p className="label-mono mb-3">
                {lang === "zh" ? "相关引擎" : "Related Engines"}
              </p>
              <div className="flex flex-wrap gap-2">
                {validEngines.map((id) => (
                  <EngineChip key={id} id={id} onOpen={onOpen} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── PathRow ────────────────────────────────────────────────── */

function PathRow({
  path,
  onOpen,
}: {
  path: LearningPath;
  onOpen: (id: string) => void;
}) {
  const { lang } = useLang();
  const validEngines = path.engines.filter((id) => ENGINE_BY_ID[id]);

  return (
    <div className="terminal rounded-xl px-6 py-5">
      {/* Title + description */}
      <div className="mb-4">
        <h3
          className="display text-base text-ghost-100 mb-1"
          style={{ letterSpacing: "-0.015em" }}
        >
          {path.title[lang]}
        </h3>
        <p
          className={`text-xs text-ghost-300 ${lang === "zh" ? "zh" : ""}`}
          style={{ lineHeight: "1.7" }}
        >
          {path.description[lang]}
        </p>
      </div>

      {/* Chip chain */}
      <div className="flex flex-wrap items-center gap-2">
        {validEngines.map((id, idx) => (
          <div key={id} className="flex items-center gap-2">
            <PathChip id={id} onOpen={onOpen} />
            {idx < validEngines.length - 1 && (
              <span
                className="mono text-xs shrink-0"
                style={{ color: "rgba(188,198,228,0.3)" }}
                aria-hidden="true"
              >
                /
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────── */

export default function CivilizationGuide() {
  const { open } = useEngineModal();
  const { lang } = useLang();
  const [openQuestionId, setOpenQuestionId] = useState<string>(
    QUESTIONS[0].id
  );

  function toggleQuestion(id: string) {
    setOpenQuestionId((prev) => (prev === id ? "" : id));
  }

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-16">
      {/* Section header */}
      <div className="mb-12 rise-in">
        <p className="label-mono mb-4">
          {lang === "zh" ? "导览" : "Guide"}
        </p>
        <h2
          className="display text-3xl gold-text mb-3"
          style={{ letterSpacing: "-0.025em" }}
        >
          {lang === "zh"
            ? "探索文明引擎"
            : "Explore the Civilization Engine"}
        </h2>
        <p
          className={`text-sm max-w-xl ${
            lang === "zh" ? "zh" : ""
          }`}
          style={{ color: "rgba(231,236,250,0.55)", lineHeight: "1.8" }}
        >
          {lang === "zh"
            ? "精选导览，而非实时聊天机器人"
            : "Curated explorations, not a live chatbot"}
        </p>
      </div>

      {/* Spectrum rule */}
      <div className="rule-signal h-px w-full mb-14 opacity-60" />

      {/* ── PART A: Big questions ── */}
      <div className="mb-14">
        <div className="flex items-baseline gap-4 mb-6">
          <p className="label-mono">
            {lang === "zh" ? "大问题" : "Big Questions"}
          </p>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(188,198,228,0.08)" }}
          />
        </div>

        <div className="flex flex-col gap-3">
          {QUESTIONS.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              isOpen={openQuestionId === q.id}
              onToggle={() => toggleQuestion(q.id)}
              onOpen={open}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        className="mb-14 h-px w-full"
        style={{ background: "rgba(188,198,228,0.07)" }}
      />

      {/* ── PART B: Learning paths ── */}
      <div>
        <div className="flex items-baseline gap-4 mb-6">
          <p className="label-mono">
            {lang === "zh" ? "学习路径" : "Learning Paths"}
          </p>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(188,198,228,0.08)" }}
          />
        </div>

        <div className="flex flex-col gap-4">
          {LEARNING_PATHS.map((path) => (
            <PathRow key={path.id} path={path} onOpen={open} />
          ))}
        </div>
      </div>
    </section>
  );
}
