"use client";

import { useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { LAYERS } from "../data/manifest";
import type { Bi } from "./lang";

/* ─── bilingual copy ─── */
const SUBTITLE: Bi = {
  en: "From Quarks to Cosmos. From Life to Consciousness.\nFrom Intelligence to Civilization. From History to Humanity’s Future.",
  zh: "从夸克到宇宙，从生命到意识，\n从智能到文明，从历史到未来。",
};

const FRAMING: Bi = {
  en: "Reality is not a collection of isolated subjects. Physics, life, mind, technology, society and civilization are layers of one evolving system — and this is a unified map of all of them, from the smallest particles to the future of intelligent civilization.",
  zh: "现实不是一堆彼此孤立的学科。物理、生命、心智、技术、社会与文明，是同一个演化系统的不同层级——这是一张统一的地图，从最小的粒子，到智能文明的未来。",
};

const STAT: Bi = {
  en: "8 layers ·  80 engines · 1 system",
  zh: "8 层 · 80 引擎 · 1 个系统",
};

const SCROLL_HINT: Bi = {
  en: "Explore the ladder",
  zh: "探索八层阶梯",
};

/* ─── star field canvas ─── */
interface Star {
  x: number;
  y: number;
  r: number;
  opacity: number;
  speed: number;
  twinkleOffset: number;
  twinkleSpeed: number;
  colorMix: number; // 0 = cool white, 1 = layer-color mote
  layerColor: [number, number, number];
}

const LAYER_COLORS_RGB: [number, number, number][] = [
  [139, 108, 240],
  [52, 211, 153],
  [34, 211, 238],
  [100, 136, 255],
  [251, 146, 60],
  [251, 113, 133],
  [232, 121, 249],
  [232, 194, 74],
];

function buildStars(w: number, h: number): Star[] {
  const count = Math.min(320, Math.floor((w * h) / 6000));
  const stars: Star[] = [];
  // Use a seeded-style deterministic sequence from index
  for (let i = 0; i < count; i++) {
    const t = i / count;
    // Cheap deterministic pseudo-random using golden ratio
    const gr = 0.6180339887;
    const r1 = ((t * gr * 1000) % 1 + 1) % 1;
    const r2 = (((t + 0.33) * gr * 1000 * 1.3) % 1 + 1) % 1;
    const r3 = (((t + 0.61) * gr * 1000 * 0.77) % 1 + 1) % 1;
    const r4 = (((t + 0.14) * gr * 1000 * 2.1) % 1 + 1) % 1;
    const r5 = (((t + 0.8) * gr * 1000 * 1.7) % 1 + 1) % 1;
    const r6 = (((t + 0.42) * gr * 1000 * 0.9) % 1 + 1) % 1;
    const layerIdx = Math.floor(r6 * LAYER_COLORS_RGB.length) % LAYER_COLORS_RGB.length;
    stars.push({
      x: r1 * w,
      y: r2 * h,
      r: 0.3 + r3 * 1.5,
      opacity: 0.1 + r4 * 0.55,
      speed: 0.015 + r5 * 0.03,
      twinkleOffset: r1 * Math.PI * 2,
      twinkleSpeed: 0.4 + r3 * 1.2,
      colorMix: r6 < 0.12 ? 1 : 0, // ~12% are colored motes
      layerColor: LAYER_COLORS_RGB[layerIdx],
    });
  }
  return stars;
}

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let stars: Star[] = [];

    function resize() {
      if (!canvas) return;
      const parent = canvas.parentElement;
      const w = parent ? parent.offsetWidth : window.innerWidth;
      const h = parent ? parent.offsetHeight : window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      stars = buildStars(w, h);
    }

    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    function draw() {
      if (!canvas || !ctx) return;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      for (const s of stars) {
        // drift: slow vertical float
        const dy = (t * s.speed * 60) % H;
        const sy = (s.y - dy + H) % H;

        // twinkle
        const tw = 0.5 + 0.5 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = s.opacity * (0.55 + 0.45 * tw);

        if (s.colorMix === 1) {
          const [r, g, b] = s.layerColor;
          ctx.beginPath();
          ctx.arc(s.x, sy, s.r * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha * 0.55})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, sy, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(222,230,255,${alpha})`;
          ctx.fill();
        }
      }

      t += 1 / 60;
      rafId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 0 }}
    />
  );
}

/* ─── single layer row ─── */
function LayerRow({ layer, i }: { layer: (typeof LAYERS)[0]; i: number }) {
  const { lang } = useLang();
  return (
    <a
      href="#explore"
      className="group relative flex items-start gap-5 rounded-xl px-5 py-4 transition-all duration-300 rise-in
                 hover:bg-ink-800/60"
      style={{
        animationDelay: `${0.55 + i * 0.08}s`,
        animationFillMode: "both",
      }}
    >
      {/* left accent bar */}
      <span
        className="mt-1 h-12 w-[3px] flex-shrink-0 rounded-full transition-all duration-300 group-hover:shadow-[0_0_14px_3px_var(--lc)]"
        style={
          {
            background: layer.color,
            "--lc": layer.color + "99",
          } as React.CSSProperties
        }
      />

      {/* roman numeral */}
      <span
        className="label-mono mt-0.5 w-8 flex-shrink-0 text-right text-[0.58rem] leading-[1.2] transition-colors duration-300 group-hover:text-white"
        style={{ color: layer.color + "cc" }}
      >
        {layer.roman}
      </span>

      {/* name + question */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={`display text-base font-semibold leading-tight text-ghost-100 transition-colors duration-300 group-hover:text-white ${lang === "zh" ? "zh text-[1.05rem]" : ""}`}
          style={{ letterSpacing: lang === "zh" ? "0.01em" : "-0.01em" }}
        >
          {layer.name[lang]}
        </span>
        <span
          className={`text-[0.75rem] leading-snug text-ghost-300/80 transition-colors duration-300 group-hover:text-ghost-200 ${lang === "zh" ? "zh" : ""}`}
        >
          {layer.coreQuestion[lang]}
        </span>
      </div>

      {/* subtle arrow hint */}
      <span className="mt-1 flex-shrink-0 translate-x-0 text-ghost-500/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ghost-300/60">
        &#8594;
      </span>
    </a>
  );
}

/* ─── main component ─── */
export default function CosmicHero() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* ── starfield ── */}
      <StarCanvas />

      {/* ── fine grid overlay ── */}
      <div className="pointer-events-none absolute inset-0 grid-fine opacity-40" style={{ zIndex: 1 }} />

      {/* ── radial colour glows ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      >
        {/* top-left violet — Reality */}
        <div
          className="absolute -left-[18vw] -top-[14vh] h-[55vh] w-[55vw] rounded-full opacity-[0.13]"
          style={{ background: "radial-gradient(circle, #8b6cf0, transparent 70%)", filter: "blur(60px)" }}
        />
        {/* top-right cyan — Intelligence */}
        <div
          className="absolute -right-[10vw] top-[5vh] h-[38vh] w-[38vw] rounded-full opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)", filter: "blur(50px)" }}
        />
        {/* bottom-center gold — Future */}
        <div
          className="absolute bottom-0 left-1/2 h-[40vh] w-[60vw] -translate-x-1/2 rounded-full opacity-[0.09]"
          style={{ background: "radial-gradient(circle, #e8c24a, transparent 70%)", filter: "blur(70px)" }}
        />
      </div>

      {/* ── content wrapper ── */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-16 md:px-12 lg:px-16" style={{ zIndex: 2 }}>

        {/* eyebrow */}
        <div className="rise-in mb-10" style={{ animationDelay: "0.05s", animationFillMode: "both" }}>
          <span className="label-mono text-gold-300/80 tracking-[0.28em]">
            Psyverse · A Civilization Operating System
          </span>
        </div>

        {/* ── TITLE BLOCK ── */}
        <div className="rise-in mb-6" style={{ animationDelay: "0.15s", animationFillMode: "both" }}>
          <h1
            className="display leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: "clamp(3.4rem, 9vw, 7.6rem)" }}
          >
            <span className="text-ghost-50">Civilization</span>{" "}
            <span className="gold-text">Engine</span>
          </h1>
          <p
            className={`zh mt-3 font-medium text-ghost-200/80 ${lang === "zh" ? "text-ghost-100/90" : ""}`}
            style={{ fontSize: "clamp(1.4rem, 3.2vw, 2.6rem)", letterSpacing: "0.04em" }}
            aria-label="文明引擎"
          >
            文明引擎
          </p>
        </div>

        {/* ── rule-signal divider ── */}
        <div
          className="rise-in mb-8 h-px w-full rule-signal opacity-70"
          style={{ animationDelay: "0.25s", animationFillMode: "both" }}
          aria-hidden="true"
        />

        {/* ── two-column layout: subtitle+framing | ladder ── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.06fr] lg:gap-16">

          {/* LEFT — subtitle + framing */}
          <div className="flex flex-col gap-6">
            {/* subtitle */}
            <div
              className="rise-in"
              style={{ animationDelay: "0.32s", animationFillMode: "both" }}
            >
              <p
                className={`leading-[1.35] text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}
                style={{ fontSize: "clamp(1.05rem, 2.1vw, 1.45rem)", whiteSpace: "pre-line" }}
              >
                <T v={SUBTITLE} />
              </p>
            </div>

            {/* framing paragraph */}
            <div
              className="rise-in"
              style={{ animationDelay: "0.4s", animationFillMode: "both" }}
            >
              <p
                className={`leading-[1.7] text-ghost-300 ${lang === "zh" ? "zh text-ghost-200/80" : ""}`}
                style={{ fontSize: "clamp(0.88rem, 1.35vw, 1.05rem)" }}
              >
                <T v={FRAMING} />
              </p>
            </div>

            {/* stat strip */}
            <div
              className="rise-in mt-auto pt-4"
              style={{ animationDelay: "0.48s", animationFillMode: "both" }}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-semibold text-ghost-100 ${lang === "zh" ? "zh text-[1rem]" : "display text-[0.95rem]"}`}
                    style={{ letterSpacing: lang === "zh" ? "0.03em" : "-0.01em" }}
                  >
                    <T v={STAT} />
                  </span>
                </div>

                {/* spectrum mini-bar */}
                <div className="h-[3px] w-48 rounded-full rule-signal opacity-60" aria-hidden="true" />

                {/* scroll hint */}
                <a
                  href="#explore"
                  className="group mt-2 inline-flex w-fit items-center gap-2 text-ghost-300 transition-colors duration-200 hover:text-gold-300"
                >
                  <span
                    className={`text-[0.78rem] ${lang === "zh" ? "zh" : "label-mono"}`}
                    style={{ letterSpacing: lang === "zh" ? "0.05em" : "0.22em" }}
                  >
                    <T v={SCROLL_HINT} />
                  </span>
                  <span
                    className="inline-block translate-y-0 transition-transform duration-300 group-hover:translate-y-1 text-[0.85rem]"
                    aria-hidden="true"
                  >
                    &#8595;
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT — 8-layer ladder */}
          <div className="flex flex-col">
            {/* ladder header */}
            <div
              className="rise-in mb-3 flex items-center gap-3"
              style={{ animationDelay: "0.45s", animationFillMode: "both" }}
            >
              <span className="label-mono text-ghost-500/70 tracking-[0.22em]">
                The Eight Layers
              </span>
              <span className="flex-1 h-px bg-ghost-500/15" aria-hidden="true" />
            </div>

            {/* layer rows — I at top, VIII at bottom (ascending index) */}
            <div className="flex flex-col">
              {LAYERS.map((layer, i) => (
                <LayerRow key={layer.id} layer={layer} i={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
