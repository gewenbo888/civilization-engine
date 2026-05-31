"use client";

import { LangProvider, LangToggle, T, useLang } from "./lang";
import { EngineModalProvider } from "./engineModal";
import { LAYERS } from "../data/manifest";
import { ENGINES } from "../data/engines";
import CosmicHero from "./CosmicHero";
import GlobalSearch from "./GlobalSearch";
import EngineExplorer from "./EngineExplorer";
import KnowledgeGraph from "./KnowledgeGraph";
import CosmicTimeline from "./CosmicTimeline";
import CivilizationGuide from "./CivilizationGuide";
import EngineDetail from "./EngineDetail";

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b border-gold-500/12 bg-ink-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <circle cx="16" cy="16" r="3" fill="#e8c24a" />
          <circle cx="16" cy="16" r="7" fill="none" stroke="#8b6cf0" strokeWidth="0.9" opacity="0.8" />
          <circle cx="16" cy="16" r="11" fill="none" stroke="#22d3ee" strokeWidth="0.8" opacity="0.6" />
          <circle cx="16" cy="16" r="14.5" fill="none" stroke="#fb7185" strokeWidth="0.7" opacity="0.45" />
          <circle cx="23" cy="16" r="1.3" fill="#34d399" />
          <circle cx="9.5" cy="11" r="1.1" fill="#6488ff" />
          <circle cx="13" cy="27" r="1" fill="#e879f9" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Civilization Engine</div>
          <div className="zh text-[0.6rem] text-ghost-300">文明引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-300 lg:flex">
        <a href="#explore" className="hover:text-gold-400">Explore</a>
        <a href="#graph" className="hover:text-gold-400">Graph</a>
        <a href="#timeline" className="hover:text-gold-400">Timeline</a>
        <a href="#guide" className="hover:text-gold-400">Guide</a>
        <a href="#search" className="hover:text-gold-400">Search</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold-400 hover:text-gold-300 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Ticker() {
  const { lang } = useLang();
  return (
    <div className="grid-bg border-y border-gold-500/12 bg-ink-900/60 py-2.5 overflow-hidden">
      <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-gold-400/70 ticker inline-block">
        {(lang === "zh"
          ? "现实 · 生命 · 智能 · 数字文明 · 技术 · 社会 · 文明 · 未来 · 从夸克到宇宙 · 从生命到意识 · 从智能到文明 · 从历史到未来 · 8 层 · 80 引擎 · 1 个系统 · "
          : "REALITY · LIFE · INTELLIGENCE · DIGITAL CIVILIZATION · TECHNOLOGY · SOCIETY · CIVILIZATION · FUTURE · FROM QUARKS TO COSMOS · FROM LIFE TO CONSCIOUSNESS · FROM INTELLIGENCE TO CIVILIZATION · 8 LAYERS · 80 ENGINES · 1 SYSTEM · ").repeat(2)}
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, intro }: { eyebrow: { en: string; zh: string }; title: { en: string; zh: string }; intro: { en: string; zh: string } }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="label-mono"><T v={eyebrow} /></div>
      <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={intro} /></p>
    </div>
  );
}

function Body() {
  return (
    <main className="relative bg-ink-950 text-ghost-100">
      <Header />
      <CosmicHero />
      <Ticker />

      {/* Explore — 8 layers × 80 engines */}
      <section id="explore" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <SectionHead
          eyebrow={{ en: "The eight layers · 八层结构", zh: "八层结构" }}
          title={{ en: "Travel between every layer of reality", zh: "在现实的每一层之间穿行" }}
          intro={{
            en: "Eight layers, ten engines each — eighty in all. Each engine answers seven questions: what it is, why it exists, how it works, how it evolved, where it stands now, where it could go, and how it connects to every other engine. Pick a layer and open any engine.",
            zh: "八个层级，每层十个引擎——共八十个。每个引擎回答七个问题：它是什么、为何存在、如何运作、如何演化、当前状态、未来可能，以及它如何与其他每一个引擎相连。选择一层，打开任意引擎。",
          }}
        />
        <div className="mx-auto mt-12 max-w-7xl"><EngineExplorer /></div>
      </section>

      {/* Knowledge graph — flagship */}
      <section id="graph" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <SectionHead
          eyebrow={{ en: "The unified knowledge graph · 统一知识图谱", zh: "统一知识图谱" }}
          title={{ en: "Every concept connects to every other", zh: "每个概念都与其他相连" }}
          intro={{
            en: "Quantum → information → life → intelligence → AI → civilization → future. The eighty engines are not a list but a network. Hover to trace how a single idea propagates across all eight layers; click any node to open it.",
            zh: "量子 → 信息 → 生命 → 智能 → 人工智能 → 文明 → 未来。八十个引擎不是一份清单，而是一张网络。悬停以追踪一个念头如何跨越全部八层传播；点击任意节点将其打开。",
          }}
        />
        <div className="mx-auto mt-10 max-w-6xl"><KnowledgeGraph /></div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <SectionHead
          eyebrow={{ en: "The civilization timeline · 文明时间轴", zh: "文明时间轴" }}
          title={{ en: "13.8 billion years on one axis", zh: "138 亿年，同一根轴" }}
          intro={{
            en: "From the Big Bang to the next civilization, the same system keeps folding into new layers. On a logarithmic scale the whole of recorded history becomes a thin bright sliver at the very end — and we are standing on it.",
            zh: "从大爆炸到下一个文明，同一系统不断折叠出新的层级。在对数尺度上，整部有文字记载的历史，缩成末端一道明亮的细缝——而我们，正站在它之上。",
          }}
        />
        <div className="mx-auto mt-10 max-w-6xl"><CosmicTimeline /></div>
      </section>

      {/* Guide */}
      <section id="guide" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <SectionHead
          eyebrow={{ en: "The civilization guide · 文明向导", zh: "文明向导" }}
          title={{ en: "Big questions, curated paths", zh: "大问题，精选路径" }}
          intro={{
            en: "What is consciousness? How does entropy relate to life? Can a machine wake up? Start from a question or follow a curated journey through the engines — each answer points you to the engines that go deeper.",
            zh: "什么是意识？熵与生命有何关系？机器会醒来吗？从一个问题出发，或沿一条精选的路径穿过这些引擎——每个答案都会指向那些可深入探索的引擎。",
          }}
        />
        <div className="mx-auto mt-12 max-w-6xl"><CivilizationGuide /></div>
      </section>

      {/* Search */}
      <section id="search" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <SectionHead
          eyebrow={{ en: "Search · 搜索", zh: "搜索" }}
          title={{ en: "Find any engine", zh: "查找任意引擎" }}
          intro={{
            en: "Search all eighty engines across the eight layers by name, theme, or layer.",
            zh: "按名称、主题或层级，搜索八层之中的全部八十个引擎。",
          }}
        />
        <div className="mx-auto mt-10 max-w-3xl"><GlobalSearch /></div>
      </section>

      {/* Final thesis */}
      <section className="relative border-t border-gold-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-10 h-px w-full max-w-md rule-signal" />
          <h2 className="display text-3xl leading-snug text-ghost-50 md:text-5xl">
            <T v={{
              en: "Physics, life, mind, technology, society and civilization are not separate subjects. They are layers of one evolving system.",
              zh: "物理、生命、心智、技术、社会与文明，不是彼此分离的学科。它们是同一个演化系统的不同层级。",
            }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "Civilization Engine exists to make those layers — and the connections between them — visible at once: a single map of knowledge from the smallest particles to the future of intelligent civilization. Not a blog, not a wiki, not a documentation portal — a civilization operating system.",
              zh: "文明引擎的存在，是为了让那些层级——以及它们之间的连接——同时可见：一张从最小的粒子，到智能文明未来的、统一的知识地图。它不是博客，不是维基，不是文档门户——它是一套文明的操作系统。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-gold-500/25 bg-ink-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-300">
              <T v={{
                en: "This map links to many standalone Psyverse engines that explore single layers in depth. Engines marked LIVE open their own dedicated sites; the rest are conceptual nodes within this unified map. The Civilization Guide offers curated explorations, not a live chatbot.",
                zh: "本地图链接到许多独立的 Psyverse 引擎，它们各自深入探索单一层级。标有 LIVE 的引擎会打开各自的独立站点；其余为本统一地图内的概念节点。文明向导提供的是精选导览，而非实时聊天机器人。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-signal" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-gold-400/70">
            Civilization Engine · 文明引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <footer className="border-t border-gold-500/12 bg-ink-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Civilization Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">文明引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-300">
              <T v={{ en: "A Civilization Operating System — 8 layers, 80 engines, one unified map from quarks to the future of intelligent civilization. Bilingual EN + 中文.", zh: "一套文明操作系统——8 层、80 引擎，一张从夸克到智能文明未来的统一地图。中英双语。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">The eight layers · 八层</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-300">
              {LAYERS.map((l) => (
                <li key={l.id}>
                  <a href="#explore" className="hover:text-gold-400">
                    <span style={{ color: l.color }}>{l.roman}</span> · <T v={l.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Within the Psyverse</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://psyverse.fun/atlas.html" className="hover:text-gold-300">The Atlas · 全部站点</a></li>
              <li><a href="https://civilization-os.psyverse.fun" className="hover:text-gold-300">Civilization OS · 文明操作系统</a></li>
              <li><a href="https://genius.psyverse.fun" className="hover:text-gold-300">The Anatomy of Genius · 天才的解剖</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-gold-400 hover:text-gold-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-signal" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-300">
          <div>© 2026 Gewenbo · Psyverse · {ENGINES.length} engines across 8 layers</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>

      {/* the shared seven-part detail modal, mounted once */}
      <EngineDetail />
    </main>
  );
}

export default function CivilizationEngine() {
  return (
    <LangProvider>
      <EngineModalProvider>
        <Body />
      </EngineModalProvider>
    </LangProvider>
  );
}
