"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { LAYERS } from "../data/manifest";
import type { LayerId } from "../data/manifest";
import { ENGINES_BY_LAYER } from "../data/engines";
import { useEngineModal } from "./engineModal";
import type { Engine } from "../data/types";

/* ──────────────────────────────────────────────────────────
   LAYER LADDER ITEM
   ────────────────────────────────────────────────────────── */
function LayerItem({
  layer,
  active,
  onClick,
}: {
  layer: (typeof LAYERS)[0];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      style={
        active
          ? {
              borderLeftColor: layer.color,
              boxShadow: `0 0 18px -4px ${layer.color}44`,
            }
          : {}
      }
      className={[
        "group w-full text-left transition-all duration-200",
        "border-l-2 pl-4 pr-3 py-3 rounded-r-lg",
        active
          ? "bg-ink-800/80 border-l-[3px]"
          : "border-l-transparent hover:border-l-ghost-500/20 hover:bg-ink-800/40",
      ].join(" ")}
    >
      <div className="flex items-baseline gap-2">
        <span
          className="label-mono text-[0.65rem] font-semibold tracking-widest shrink-0"
          style={{ color: layer.color }}
        >
          {layer.roman}
        </span>
        <span
          className={[
            "display text-[0.85rem] font-semibold leading-snug",
            active ? "text-ghost-100" : "text-ghost-300 group-hover:text-ghost-200",
          ].join(" ")}
        >
          <T v={layer.name} />
        </span>
      </div>
      <p className="mt-0.5 text-[0.68rem] text-ghost-500 leading-tight line-clamp-1 pl-[1.5rem]">
        <T v={layer.coreQuestion} />
      </p>
    </button>
  );
}

/* ──────────────────────────────────────────────────────────
   LAYER CHIP (mobile horizontal strip)
   ────────────────────────────────────────────────────────── */
function LayerChip({
  layer,
  active,
  onClick,
}: {
  layer: (typeof LAYERS)[0];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      style={
        active
          ? { borderColor: layer.color, color: layer.color }
          : {}
      }
      className={[
        "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-200 text-[0.72rem] font-medium whitespace-nowrap",
        active
          ? "bg-ink-800/90"
          : "border-ghost-500/20 text-ghost-400 hover:border-ghost-400/40 hover:text-ghost-200",
      ].join(" ")}
    >
      <span className="label-mono font-bold text-[0.6rem] tracking-wider">{layer.roman}</span>
      <T v={layer.name} />
    </button>
  );
}

/* ──────────────────────────────────────────────────────────
   ENGINE CARD
   ────────────────────────────────────────────────────────── */
function EngineCard({
  engine,
  accentColor,
}: {
  engine: Engine;
  accentColor: string;
}) {
  const { open } = useEngineModal();

  return (
    <button
      onClick={() => open(engine.id)}
      className="holo group w-full text-left flex flex-col gap-2 p-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
      style={{ borderTopColor: accentColor, borderTopWidth: "2px" }}
    >
      {/* Name row */}
      <div className="flex items-start justify-between gap-2">
        <span className="display text-[0.875rem] font-semibold text-ghost-100 leading-snug">
          <T v={engine.name} />
        </span>
        {engine.live && (
          <span className="flex items-center gap-1 shrink-0 mt-0.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "#e8c24a" }}
            />
            <span className="label-mono text-[0.55rem] font-bold tracking-widest text-gold-400">
              LIVE
            </span>
          </span>
        )}
      </div>

      {/* Tagline */}
      <p className="text-[0.75rem] text-ghost-400 leading-snug line-clamp-2">
        <T v={engine.tagline} />
      </p>
    </button>
  );
}

/* ──────────────────────────────────────────────────────────
   LAYER HEADER
   ────────────────────────────────────────────────────────── */
function LayerHeader({ layer }: { layer: (typeof LAYERS)[0] }) {
  return (
    <div className="mb-6 space-y-2">
      <div className="flex items-center gap-3">
        <span
          className="label-mono text-[0.7rem] font-bold tracking-[0.2em]"
          style={{ color: layer.color }}
        >
          LAYER {layer.roman}
        </span>
        <div className="rule-signal flex-1" />
      </div>
      <h2 className="display text-2xl md:text-3xl font-bold text-ghost-100 leading-tight">
        <T v={layer.name} />
      </h2>
      <p className="gold-text text-[0.8rem] font-medium tracking-wide">
        <T v={layer.coreQuestion} />
      </p>
      <p className="text-ghost-400 text-[0.82rem] leading-relaxed max-w-2xl">
        <T v={layer.blurb} />
      </p>
      <div className="flex items-center gap-4 pt-1">
        <span className="label-mono text-[0.65rem] text-ghost-500 tracking-wider">
          10 engines · 10 个引擎
        </span>
        <span
          className="block w-1 h-1 rounded-full opacity-40"
          style={{ backgroundColor: layer.color }}
        />
        <span className="label-mono text-[0.65rem] text-ghost-500 tracking-wider">
          8 layers · 80 engines
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   ENGINES GRID
   ────────────────────────────────────────────────────────── */
function EnginesGrid({
  layerId,
  accentColor,
}: {
  layerId: LayerId;
  accentColor: string;
}) {
  const engines = ENGINES_BY_LAYER[layerId] ?? [];

  return (
    <div
      key={layerId}
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 rise-in"
    >
      {engines.map((engine) => (
        <EngineCard key={engine.id} engine={engine} accentColor={accentColor} />
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   ROOT EXPORT
   ────────────────────────────────────────────────────────── */
export default function EngineExplorer() {
  const [active, setActive] = useState<LayerId>(LAYERS[0].id);
  const activeLayer = LAYERS.find((l) => l.id === active)!;

  return (
    <section className="relative w-full min-h-screen bg-ink-950 grid-fine">
      {/* Section label */}
      <div className="border-b border-ghost-500/10 px-5 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="label-mono text-[0.65rem] tracking-[0.2em] text-ghost-500">
            ENGINE EXPLORER
          </span>
          <span className="label-mono text-[0.65rem] tracking-[0.2em] text-ghost-600">
            8 LAYERS · 80 ENGINES
          </span>
        </div>
      </div>

      {/* ── MOBILE: horizontal chip strip ── */}
      <div className="md:hidden flex gap-2 overflow-x-auto px-4 py-3 border-b border-ghost-500/10 no-scrollbar">
        {LAYERS.map((layer) => (
          <LayerChip
            key={layer.id}
            layer={layer}
            active={layer.id === active}
            onClick={() => setActive(layer.id)}
          />
        ))}
      </div>

      {/* ── DESKTOP: sidebar + main ── */}
      <div className="hidden md:flex min-h-[80vh]">
        {/* LEFT LADDER */}
        <aside className="w-56 lg:w-64 shrink-0 border-r border-ghost-500/10 py-5 px-2 space-y-0.5 bg-ink-900/60">
          {LAYERS.map((layer) => (
            <LayerItem
              key={layer.id}
              layer={layer}
              active={layer.id === active}
              onClick={() => setActive(layer.id)}
            />
          ))}
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto px-6 lg:px-10 py-8">
          <LayerHeader layer={activeLayer} />
          <EnginesGrid layerId={active} accentColor={activeLayer.color} />
        </main>
      </div>

      {/* ── MOBILE: main content below chips ── */}
      <div className="md:hidden px-4 py-6">
        <LayerHeader layer={activeLayer} />
        <EnginesGrid layerId={active} accentColor={activeLayer.color} />
      </div>
    </section>
  );
}
