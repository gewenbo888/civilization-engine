"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { T, useLang } from "./lang";
import { useEngineModal } from "./engineModal";

/* ─── Types ────────────────────────────────────────────────────────────── */

type LayerColor =
  | "reality"
  | "life"
  | "intelligence"
  | "digital"
  | "technology"
  | "society"
  | "civilization"
  | "future";

interface Milestone {
  id: string;
  /** Years before present (positive = past). */
  yearsAgo: number;
  layer: LayerColor;
  name: { en: string; zh: string };
  note: { en: string; zh: string };
  engineId: string;
}

type ViewMode = "log" | "eras";

/* ─── Layer colour map ─────────────────────────────────────────────────── */

const LAYER_COLOR: Record<LayerColor, string> = {
  reality:      "#8b6cf0",
  life:         "#34d399",
  intelligence: "#22d3ee",
  digital:      "#6488ff",
  technology:   "#fb923c",
  society:      "#fb7185",
  civilization: "#e879f9",
  future:       "#e8c24a",
};

/* ─── Milestone data ───────────────────────────────────────────────────── */

const MILESTONES: Milestone[] = [
  {
    id: "big-bang",
    yearsAgo: 13_800_000_000,
    layer: "reality",
    name: { en: "Big Bang", zh: "大爆炸" },
    note: {
      en: "The universe erupts from a singularity of infinite density. Space, time, matter, and energy are born in a single instant 13.8 billion years ago.",
      zh: "宇宙从无限密度的奇点中爆发而生。138亿年前的瞬间，空间、时间、物质与能量同时诞生。",
    },
    engineId: "cosmos-engine",
  },
  {
    id: "first-stars",
    yearsAgo: 13_400_000_000,
    layer: "reality",
    name: { en: "First Stars & Galaxies", zh: "第一批恒星与星系" },
    note: {
      en: "Hydrogen clouds collapse under gravity, igniting the first stars. Their nuclear furnaces forge every heavy element that life will one day require.",
      zh: "氢气云在重力作用下坍缩，点燃第一批恒星。它们的核聚变炉锻造出生命未来所需的每一种重元素。",
    },
    engineId: "matter-engine",
  },
  {
    id: "earth-forms",
    yearsAgo: 4_500_000_000,
    layer: "reality",
    name: { en: "Earth Forms", zh: "地球形成" },
    note: {
      en: "The young Sun's accretion disk coalesces into the third rock. Four and a half billion years of geological and chemical evolution begin.",
      zh: "年轻太阳的吸积盘凝聚成第三颗岩石行星。四十五亿年的地质与化学演化由此启程。",
    },
    engineId: "spacetime-engine",
  },
  {
    id: "life-begins",
    yearsAgo: 3_800_000_000,
    layer: "life",
    name: { en: "Life Begins", zh: "生命起源" },
    note: {
      en: "Self-replicating molecules emerge in warm shallow seas. Chemistry crosses the threshold into biology — the most consequential transition in Earth's history.",
      zh: "自我复制的分子在温暖的浅海中涌现。化学跨越了生物学的门槛——这是地球历史上最深远的转变。",
    },
    engineId: "life-engine",
  },
  {
    id: "cambrian",
    yearsAgo: 540_000_000,
    layer: "life",
    name: { en: "Cambrian Explosion", zh: "寒武纪大爆发" },
    note: {
      en: "Complex multicellular body plans explode onto the evolutionary stage in under 20 million years. Eyes, limbs, and predation invent the animal world.",
      zh: "复杂多细胞体型在不到两千万年内爆炸式涌现。眼睛、四肢与捕食行为共同发明了动物世界。",
    },
    engineId: "gene-editing-engine",
  },
  {
    id: "homo-sapiens",
    yearsAgo: 300_000,
    layer: "life",
    name: { en: "Homo Sapiens", zh: "智人出现" },
    note: {
      en: "Anatomically modern humans appear in Africa. A species uniquely capable of cumulative culture, language, and abstract thought emerges from the primate lineage.",
      zh: "解剖学意义上的现代人类在非洲出现。一个能够积累文化、语言与抽象思维的物种从灵长类谱系中崛起。",
    },
    engineId: "intelligence-bio-engine",
  },
  {
    id: "civilization",
    yearsAgo: 5_000,
    layer: "civilization",
    name: { en: "Civilization Emerges", zh: "文明诞生" },
    note: {
      en: "Writing, cities, and states crystallize in Mesopotamia and the Nile Valley. Collective intelligence is finally stored outside the skull.",
      zh: "文字、城市与国家在美索不达米亚和尼罗河谷结晶成形。集体智慧首次被存储于颅骨之外。",
    },
    engineId: "civilization-os-engine",
  },
  {
    id: "industrial",
    yearsAgo: 265,
    layer: "technology",
    name: { en: "Industrial Revolution", zh: "工业革命" },
    note: {
      en: "Steam power decouples human prosperity from muscle. Energy consumption, population, and complexity begin their exponential climb around 1760.",
      zh: "蒸汽动力将人类的繁荣与肌肉力量脱钩。约1760年起，能源消耗、人口与复杂性开始指数级攀升。",
    },
    engineId: "energy-revolution-engine",
  },
  {
    id: "information",
    yearsAgo: 75,
    layer: "digital",
    name: { en: "Information Revolution", zh: "信息革命" },
    note: {
      en: "The transistor, stored-program computer, and global networks transform information into the primary substrate of economic and cultural life.",
      zh: "晶体管、存储程序计算机与全球网络将信息转变为经济与文化生活的主要基底，约始于1950年。",
    },
    engineId: "information-engine",
  },
  {
    id: "ai-revolution",
    yearsAgo: 12,
    layer: "intelligence",
    name: { en: "AI Revolution", zh: "人工智能革命" },
    note: {
      en: "Deep learning surpasses human perception benchmarks from 2012 onward. Large language models then compress and generate knowledge at civilizational scale.",
      zh: "深度学习自2012年起超越人类感知基准。大型语言模型随后在文明尺度上压缩与生成知识。",
    },
    engineId: "ai-engine",
  },
  {
    id: "future",
    yearsAgo: -1_000_000,
    layer: "future",
    name: { en: "Future Civilization", zh: "未来文明" },
    note: {
      en: "A civilization that masters energy, matter, information, and consciousness at planetary and stellar scales. The arc of deep time bends toward complexity.",
      zh: "一个在行星与恒星尺度上驾驭能量、物质、信息与意识的文明。深时的弧线指向越来越高的复杂性。",
    },
    engineId: "future-of-humanity-engine",
  },
];

/* ─── Era data for the "Eras" view ─────────────────────────────────────── */

interface Era {
  label: { en: string; zh: string };
  span: { en: string; zh: string };
  color: string;
  milestoneIds: string[];
}

const ERAS: Era[] = [
  {
    label: { en: "Cosmic Dawn", zh: "宇宙黎明" },
    span: { en: "13.8–4.5 Bya", zh: "138–45亿年前" },
    color: LAYER_COLOR.reality,
    milestoneIds: ["big-bang", "first-stars"],
  },
  {
    label: { en: "Earth & Life", zh: "地球与生命" },
    span: { en: "4.5 Bya–540 Mya", zh: "45亿–5.4亿年前" },
    color: LAYER_COLOR.life,
    milestoneIds: ["earth-forms", "life-begins", "cambrian"],
  },
  {
    label: { en: "The Human Animal", zh: "人类动物" },
    span: { en: "300 Kya–5 Kya", zh: "30万–5千年前" },
    color: LAYER_COLOR.society,
    milestoneIds: ["homo-sapiens"],
  },
  {
    label: { en: "Civilization", zh: "文明时代" },
    span: { en: "5 Kya–1760 CE", zh: "公元前3000年–1760年" },
    color: LAYER_COLOR.civilization,
    milestoneIds: ["civilization"],
  },
  {
    label: { en: "Machine Age", zh: "机器时代" },
    span: { en: "1760–2012 CE", zh: "1760–2012年" },
    color: LAYER_COLOR.technology,
    milestoneIds: ["industrial", "information"],
  },
  {
    label: { en: "Intelligence Age", zh: "智能时代" },
    span: { en: "2012–present", zh: "2012年至今" },
    color: LAYER_COLOR.intelligence,
    milestoneIds: ["ai-revolution"],
  },
  {
    label: { en: "Future", zh: "未来" },
    span: { en: "Beyond", zh: "未来" },
    color: LAYER_COLOR.future,
    milestoneIds: ["future"],
  },
];

/* ─── Log-scale helpers ────────────────────────────────────────────────── */

/**
 * Map yearsAgo → a [0,1] position along the log axis.
 * For the "future" node (yearsAgo < 0) we place it at 1.0.
 * Reference origin: Big Bang = 13.8e9 years ago.
 */
const LOG_MIN = Math.log10(10);            // 1 year ago  → left anchor doesn't matter
const LOG_MAX = Math.log10(13_800_000_000);

function logPosition(yearsAgo: number): number {
  if (yearsAgo <= 0) return 1.0;
  const v = Math.log10(Math.max(yearsAgo, 1));
  // Map so that distant past = 0 (left), recent = right (high position number)
  // We want Big Bang at x=0, future at x=1
  // So: x = (LOG_MAX - v) / (LOG_MAX - LOG_MIN)  — but flip so big-bang is LEFT
  return (LOG_MAX - v) / (LOG_MAX - LOG_MIN);
}

/* Given a yearsAgo, produce a concise human-readable label. */
function formatYears(yearsAgo: number, lang: "en" | "zh"): string {
  if (yearsAgo <= 0)
    return lang === "zh" ? "未来" : "Future";
  if (yearsAgo >= 1_000_000_000)
    return lang === "zh"
      ? `${(yearsAgo / 1_000_000_000).toFixed(1)} 亿年前`
      : `${(yearsAgo / 1_000_000_000).toFixed(1)} Bya`;
  if (yearsAgo >= 1_000_000)
    return lang === "zh"
      ? `${(yearsAgo / 1_000_000).toFixed(0)} 百万年前`
      : `${(yearsAgo / 1_000_000).toFixed(0)} Mya`;
  if (yearsAgo >= 1_000)
    return lang === "zh"
      ? `${(yearsAgo / 1_000).toFixed(0)} 千年前`
      : `${(yearsAgo / 1_000).toFixed(0)} Kya`;
  return lang === "zh"
    ? `${Math.round(yearsAgo)} 年前`
    : `${Math.round(yearsAgo)} ya`;
}

/* ─── Tick marks for the log axis ──────────────────────────────────────── */

interface Tick {
  yearsAgo: number;
  label: { en: string; zh: string };
  pos: number; // 0..1
}

const TICKS: Tick[] = [
  { yearsAgo: 13_800_000_000, label: { en: "13.8 Bya", zh: "138亿" }, pos: logPosition(13_800_000_000) },
  { yearsAgo: 10_000_000_000, label: { en: "10 Bya", zh: "100亿" }, pos: logPosition(10_000_000_000) },
  { yearsAgo: 4_500_000_000,  label: { en: "4.5 Bya", zh: "45亿" },  pos: logPosition(4_500_000_000) },
  { yearsAgo: 1_000_000_000,  label: { en: "1 Bya", zh: "10亿" },    pos: logPosition(1_000_000_000) },
  { yearsAgo: 500_000_000,    label: { en: "500 Mya", zh: "5亿" },   pos: logPosition(500_000_000) },
  { yearsAgo: 100_000_000,    label: { en: "100 Mya", zh: "1亿" },   pos: logPosition(100_000_000) },
  { yearsAgo: 1_000_000,      label: { en: "1 Mya", zh: "100万" },   pos: logPosition(1_000_000) },
  { yearsAgo: 10_000,         label: { en: "10 Kya", zh: "1万" },    pos: logPosition(10_000) },
  { yearsAgo: 1_000,          label: { en: "1 Kya", zh: "1千" },     pos: logPosition(1_000) },
  { yearsAgo: 100,            label: { en: "100 ya", zh: "百年" },   pos: logPosition(100) },
  { yearsAgo: 10,             label: { en: "10 ya", zh: "十年" },    pos: logPosition(10) },
];

/* ─── Milestone node (log view) ────────────────────────────────────────── */

function MilestoneNode({
  milestone,
  pos,
  isActive,
  index,
  onSelect,
}: {
  milestone: Milestone;
  pos: number;
  isActive: boolean;
  index: number;
  onSelect: () => void;
}) {
  const color = LAYER_COLOR[milestone.layer];
  // Alternate nodes above/below the axis
  const above = index % 2 === 0;

  return (
    <div
      className="absolute"
      style={{
        left: `${pos * 100}%`,
        top: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: isActive ? 20 : 10,
      }}
    >
      {/* Stem */}
      <div
        className="absolute left-1/2"
        style={{
          width: 1,
          height: 22,
          background: `${color}55`,
          top: above ? undefined : "50%",
          bottom: above ? "50%" : undefined,
          transform: "translateX(-50%)",
        }}
      />
      {/* Node dot */}
      <button
        onClick={onSelect}
        aria-label={milestone.name.en}
        className="relative block transition-transform duration-150"
        style={{ transform: isActive ? "scale(1.35)" : "scale(1)" }}
      >
        <span
          className="block rounded-full border-2 transition-all duration-150"
          style={{
            width: isActive ? 14 : 10,
            height: isActive ? 14 : 10,
            background: color,
            borderColor: isActive ? "#f7e4a6" : `${color}aa`,
            boxShadow: isActive ? `0 0 12px 3px ${color}66` : "none",
          }}
        />
      </button>
      {/* Mini label */}
      <div
        className="pointer-events-none absolute whitespace-nowrap"
        style={{
          left: "50%",
          transform: "translateX(-50%)",
          top: above ? undefined : "calc(100% + 28px)",
          bottom: above ? "calc(100% + 28px)" : undefined,
          maxWidth: 80,
          textAlign: "center",
        }}
      >
        <span
          className="block text-[0.52rem] leading-tight"
          style={{ color: isActive ? "#f7e4a6" : `${color}cc`, fontFamily: "var(--font-mono, monospace)" }}
        >
          {milestone.name.en}
        </span>
      </div>
    </div>
  );
}

/* ─── Detail card ───────────────────────────────────────────────────────── */

function DetailCard({
  milestone,
  onExplore,
}: {
  milestone: Milestone;
  onExplore: (id: string) => void;
}) {
  const { lang } = useLang();
  const color = LAYER_COLOR[milestone.layer];

  return (
    <div
      className="rise-in rounded-xl border p-5"
      style={{
        background: "rgba(5,7,15,0.85)",
        borderColor: `${color}44`,
        boxShadow: `0 0 32px 0 ${color}18`,
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className="inline-block h-2 w-2 shrink-0 rounded-full"
          style={{ background: color }}
        />
        <span
          className="label-mono text-[0.65rem] uppercase tracking-widest"
          style={{ color }}
        >
          {milestone.layer}
        </span>
        <span className="label-mono text-[0.65rem] text-ghost-300/60">
          {formatYears(milestone.yearsAgo, lang)}
        </span>
      </div>
      <h3 className="display mb-2 text-base font-semibold text-ghost-100">
        <T v={milestone.name} />
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-ghost-300">
        <T v={milestone.note} />
      </p>
      <button
        onClick={() => onExplore(milestone.engineId)}
        className="label-mono inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[0.72rem] text-ghost-100 transition-all hover:bg-white/5 active:scale-95"
        style={{ borderColor: `${color}55` }}
      >
        <span style={{ color }}>{lang === "zh" ? "探索引擎" : "Explore the Engine"}</span>
        <span className="opacity-50">/</span>
        <span style={{ color }}>{lang === "zh" ? "Explore the Engine" : "探索引擎"}</span>
      </button>
    </div>
  );
}

/* ─── Era card ──────────────────────────────────────────────────────────── */

function EraCard({
  era,
  milestones,
  onSelect,
}: {
  era: Era;
  milestones: Milestone[];
  onSelect: (m: Milestone) => void;
}) {
  const { lang } = useLang();
  return (
    <div
      className="flex flex-col rounded-xl border p-4 transition-all"
      style={{ borderColor: `${era.color}33`, background: `${era.color}08` }}
    >
      <div
        className="mb-1 h-0.5 w-8 rounded-full"
        style={{ background: era.color }}
      />
      <p className="label-mono text-[0.62rem] uppercase tracking-widest" style={{ color: era.color }}>
        {era.span[lang]}
      </p>
      <p className="mt-1 font-semibold text-ghost-100 text-sm">
        {era.label[lang]}
      </p>
      <div className="mt-3 flex flex-col gap-1.5">
        {milestones.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m)}
            className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-left text-ghost-300 transition-all hover:bg-white/5 hover:text-ghost-100"
          >
            <span
              className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: LAYER_COLOR[m.layer] }}
            />
            <span className="text-xs leading-snug">
              {m.name[lang]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main component ────────────────────────────────────────────────────── */

export default function CosmicTimeline() {
  const { lang } = useLang();
  const { open } = useEngineModal();

  const [view, setView] = useState<ViewMode>("log");
  const [activeId, setActiveId] = useState<string>("big-bang");

  const activeMilestone = MILESTONES.find((m) => m.id === activeId) ?? MILESTONES[0];

  const handleExplore = useCallback(
    (engineId: string) => {
      open(engineId);
    },
    [open]
  );

  /* Keyboard navigation along log axis */
  const sortedByPos = [...MILESTONES].sort(
    (a, b) => logPosition(a.yearsAgo) - logPosition(b.yearsAgo)
  );

  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (view !== "log") return;
      const idx = sortedByPos.findIndex((m) => m.id === activeId);
      if (e.key === "ArrowRight" && idx < sortedByPos.length - 1) {
        setActiveId(sortedByPos[idx + 1].id);
      } else if (e.key === "ArrowLeft" && idx > 0) {
        setActiveId(sortedByPos[idx - 1].id);
      }
    },
    [view, activeId, sortedByPos]
  );

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: "#05070f",
        minHeight: 460,
      }}
      onKeyDown={handleKey}
      tabIndex={0}
      aria-label="Cosmic Timeline"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 grid-fine opacity-20"
        aria-hidden="true"
      />

      {/* Subtle starfield — deterministic positions using golden ratio */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => {
          const phi = 0.6180339887;
          const x = ((i * phi * 100) % 100).toFixed(2);
          const y = ((i * phi * phi * 100) % 100).toFixed(2);
          const s = (((i * 7) % 3) + 1) * 0.7;
          const op = 0.2 + ((i * 13) % 40) / 120;
          return (
            <span
              key={i}
              className="twinkle absolute rounded-full bg-ghost-100"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: s,
                height: s,
                opacity: op,
                animationDelay: `${(i * 0.37) % 4}s`,
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="label-mono mb-1 text-[0.65rem] uppercase tracking-widest text-ghost-300/60">
              {lang === "zh" ? "宇宙时间线" : "Cosmic Timeline"}
            </p>
            <h2 className="display text-xl font-semibold text-ghost-100">
              {lang === "zh" ? (
                <>138亿年：深时之弧</>
              ) : (
                <>13.8 Billion Years: The Arc of Deep Time</>
              )}
            </h2>
            <p className="mt-1 max-w-md text-xs text-ghost-300/70 leading-relaxed">
              {lang === "zh"
                ? "文明不过是时间轴末端最薄的一片。对数尺度揭示了时间真正的结构。"
                : "Civilization is a sliver at the very end of the axis. Logarithmic scale reveals the true structure of time."}
            </p>
          </div>

          {/* View toggle */}
          <div className="flex overflow-hidden rounded-full border border-ghost-300/20 text-[0.7rem] font-mono shrink-0">
            <button
              onClick={() => setView("log")}
              className={`px-4 py-1.5 transition ${
                view === "log"
                  ? "bg-gold-500/20 text-gold-300"
                  : "text-ghost-300 hover:text-ghost-100"
              }`}
            >
              {lang === "zh" ? "对数尺度" : "Log Scale"}
            </button>
            <span className="border-r border-ghost-300/20" />
            <button
              onClick={() => setView("eras")}
              className={`px-4 py-1.5 transition ${
                view === "eras"
                  ? "bg-gold-500/20 text-gold-300"
                  : "text-ghost-300 hover:text-ghost-100"
              }`}
            >
              {lang === "zh" ? "纪元" : "Eras"}
            </button>
          </div>
        </div>

        {/* ── LOG VIEW ── */}
        {view === "log" && (
          <div>
            {/* Axis container */}
            <div
              className="relative mx-auto"
              style={{ height: 140, userSelect: "none" }}
            >
              {/* The axis line */}
              <div
                className="absolute"
                style={{
                  left: "0%",
                  right: "0%",
                  top: "50%",
                  height: 1.5,
                  background:
                    "linear-gradient(to right, #8b6cf055, #34d39944, #22d3ee44, #6488ff44, #fb923c44, #e879f944, #e8c24a)",
                  transform: "translateY(-50%)",
                }}
              />

              {/* Tick marks */}
              {TICKS.map((tick) => (
                <div
                  key={tick.yearsAgo}
                  className="pointer-events-none absolute"
                  style={{
                    left: `${(1 - tick.pos) * 100}%`,
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    style={{ width: 1, height: 8, background: "#8593ba44", margin: "0 auto" }}
                  />
                  <span
                    className="mono absolute whitespace-nowrap text-[0.5rem]"
                    style={{
                      color: "#8593ba66",
                      top: 10,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  >
                    {tick.label[lang]}
                  </span>
                </div>
              ))}

              {/* Milestone nodes */}
              {MILESTONES.map((m, i) => {
                const pos = 1 - logPosition(m.yearsAgo);
                return (
                  <MilestoneNode
                    key={m.id}
                    milestone={m}
                    pos={pos}
                    isActive={m.id === activeId}
                    index={i}
                    onSelect={() => setActiveId(m.id)}
                  />
                );
              })}
            </div>

            {/* Axis direction label */}
            <div className="mt-2 flex justify-between">
              <span className="mono text-[0.55rem] text-ghost-300/40">
                {lang === "zh" ? "← 遥远的过去" : "← Distant Past"}
              </span>
              <span className="mono text-[0.55rem] text-ghost-300/40">
                {lang === "zh" ? "近期 →" : "Recent →"}
              </span>
            </div>

            {/* Keyboard hint */}
            <p className="mt-1 text-center text-[0.55rem] text-ghost-300/30 font-mono">
              {lang === "zh" ? "点击节点或按 ← → 在时间中穿行" : "Click a node or press ← → to travel through time"}
            </p>

            {/* Detail card */}
            <div className="mt-5">
              <DetailCard
                milestone={activeMilestone}
                onExplore={handleExplore}
              />
            </div>
          </div>
        )}

        {/* ── ERAS VIEW ── */}
        {view === "eras" && (
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {ERAS.map((era) => {
                const eraMs = era.milestoneIds
                  .map((id) => MILESTONES.find((m) => m.id === id))
                  .filter((m): m is Milestone => m !== undefined);
                return (
                  <EraCard
                    key={era.label.en}
                    era={era}
                    milestones={eraMs}
                    onSelect={(m) => {
                      setActiveId(m.id);
                      setView("log");
                    }}
                  />
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-5 flex flex-wrap gap-3">
              {(Object.entries(LAYER_COLOR) as [LayerColor, string][]).map(
                ([layer, color]) => (
                  <span
                    key={layer}
                    className="flex items-center gap-1.5 text-[0.65rem] text-ghost-300/70"
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ background: color }}
                    />
                    {layer}
                  </span>
                )
              )}
            </div>

            <p className="mt-4 text-center text-xs text-ghost-300/50 leading-relaxed max-w-lg mx-auto">
              {lang === "zh"
                ? "点击任一事件以在对数视图中跳转至该节点。"
                : "Click any event to jump to it on the log-scale view."}
            </p>
          </div>
        )}

        {/* Bottom caption */}
        <div className="rule-signal mt-6 pt-4">
          <p className="text-[0.62rem] text-ghost-300/40 leading-relaxed">
            {lang === "zh"
              ? "对数尺度：每向右移动一格代表时间缩短一个数量级。文明（5千年）在整个宇宙时间轴上仅占最末端约0.03%的位置。"
              : "Logarithmic scale: each step right compresses one order of magnitude. Civilization (5 Kya) occupies only the last ~0.03% of the cosmic timeline."}
          </p>
        </div>
      </div>
    </section>
  );
}
