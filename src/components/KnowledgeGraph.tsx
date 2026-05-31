"use client";

import { useState, useEffect, useRef } from "react";
import { useLang } from "./lang";
import { ENGINES, ENGINE_BY_ID } from "../data/engines";
import { LAYERS, LAYER_BY_ID } from "../data/manifest";
import type { LayerId } from "../data/manifest";
import { useEngineModal } from "./engineModal";

// ─── Layout constants ────────────────────────────────────────────────────────

const VW = 1000;
const VH = 660;
const CX = VW / 2;
const CY = VH / 2;

const RING_R = 262;     // cluster centres orbit radius
const CLUSTER_R = 50;   // engine nodes within each cluster
const NODE_R = 6;
const NODE_R_HOVER = 10;

// ─── Deterministic layout helpers ────────────────────────────────────────────

function clusterCenter(layerIndex: number): { x: number; y: number } {
  // layer indices 1–8, evenly spaced; layer I at top (-π/2 offset)
  const angle = ((layerIndex - 1) / 8) * 2 * Math.PI - Math.PI / 2;
  return {
    x: CX + RING_R * Math.cos(angle),
    y: CY + RING_R * Math.sin(angle),
  };
}

function nodePosition(
  layerIndex: number,
  nodeIndexInLayer: number,
  totalInLayer: number
): { x: number; y: number } {
  const cc = clusterCenter(layerIndex);
  const angle = (nodeIndexInLayer / totalInLayer) * 2 * Math.PI - Math.PI / 2;
  return {
    x: cc.x + CLUSTER_R * Math.cos(angle),
    y: cc.y + CLUSTER_R * Math.sin(angle),
  };
}

// ─── Pre-compute node positions ──────────────────────────────────────────────

type NodeData = {
  engine: (typeof ENGINES)[number];
  x: number;
  y: number;
  color: string;
};

const NODES: NodeData[] = (() => {
  const byLayer: Record<string, (typeof ENGINES)[number][]> = {};
  for (const e of ENGINES) {
    if (!byLayer[e.layer]) byLayer[e.layer] = [];
    byLayer[e.layer].push(e);
  }
  const result: NodeData[] = [];
  for (const layer of LAYERS) {
    const engines = byLayer[layer.id] ?? [];
    engines.forEach((engine, i) => {
      const pos = nodePosition(layer.index, i, engines.length);
      result.push({ engine, x: pos.x, y: pos.y, color: layer.color });
    });
  }
  return result;
})();

const NODE_BY_ID: Record<string, NodeData> = Object.fromEntries(
  NODES.map((n) => [n.engine.id, n])
);

// ─── Pre-compute edges ───────────────────────────────────────────────────────

type EdgeData = {
  a: string;
  b: string;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  crossLayer: boolean;
};

const EDGES: EdgeData[] = (() => {
  const seen = new Set<string>();
  const result: EdgeData[] = [];
  for (const engine of ENGINES) {
    for (const rel of engine.relationships) {
      if (!ENGINE_BY_ID[rel]) continue;
      const key = [engine.id, rel].sort().join("--");
      if (seen.has(key)) continue;
      seen.add(key);
      const na = NODE_BY_ID[engine.id];
      const nb = NODE_BY_ID[rel];
      if (!na || !nb) continue;
      result.push({
        a: engine.id,
        b: rel,
        ax: na.x,
        ay: na.y,
        bx: nb.x,
        by: nb.y,
        crossLayer: na.engine.layer !== nb.engine.layer,
      });
    }
  }
  return result;
})();

// ─── Helpers ─────────────────────────────────────────────────────────────────

function edgeTouchesNode(edge: EdgeData, id: string): boolean {
  return edge.a === id || edge.b === id;
}

function edgeTouchesLayer(edge: EdgeData, layerId: LayerId): boolean {
  const na = NODE_BY_ID[edge.a];
  const nb = NODE_BY_ID[edge.b];
  return na?.engine.layer === layerId || nb?.engine.layer === layerId;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function KnowledgeGraph() {
  const { lang } = useLang();
  const { open } = useEngineModal();

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusLayer, setFocusLayer] = useState<LayerId | null>(null);
  const [tooltip, setTooltip] = useState<{ id: string; x: number; y: number } | null>(null);

  // Deterministic twinkle delays (set client-side only)
  const twinkleDelays = useRef<number[]>([]);
  const [twinkleReady, setTwinkleReady] = useState(false);

  useEffect(() => {
    // Golden-ratio offset per node index, mod animation period (3.6s)
    twinkleDelays.current = NODES.map((_, i) => -((i * 0.618033) % 3.6));
    setTwinkleReady(true);
  }, []);

  // Subtle ambient ring pulse via RAF
  const [ringOp, setRingOp] = useState(0.07);
  useEffect(() => {
    let raf: number;
    let t0: number | null = null;
    function tick(ts: number) {
      if (t0 === null) t0 = ts;
      const s = (ts - t0) / 1000;
      setRingOp(0.055 + 0.025 * Math.sin(s * 0.38));
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ── Visual state calculators ─────────────────────────────────────────────

  function edgeOpacity(edge: EdgeData): number {
    if (hoveredId !== null) {
      return edgeTouchesNode(edge, hoveredId) ? 0.9 : 0.04;
    }
    if (focusLayer !== null) {
      return edgeTouchesLayer(edge, focusLayer) ? 0.65 : 0.03;
    }
    return edge.crossLayer ? 0.09 : 0.2;
  }

  function edgeColor(edge: EdgeData): string {
    if (hoveredId !== null && edgeTouchesNode(edge, hoveredId)) {
      return NODE_BY_ID[hoveredId]?.color ?? "#e8c24a";
    }
    if (focusLayer !== null && edgeTouchesLayer(edge, focusLayer)) {
      return LAYER_BY_ID[focusLayer].color;
    }
    return "#8593ba";
  }

  function edgeWidth(edge: EdgeData): number {
    if (hoveredId !== null && edgeTouchesNode(edge, hoveredId)) return 1.6;
    if (focusLayer !== null && edgeTouchesLayer(edge, focusLayer)) return 1.2;
    return 0.7;
  }

  function nodeOpacity(node: NodeData): number {
    if (hoveredId !== null) {
      if (node.engine.id === hoveredId) return 1;
      const hNode = NODE_BY_ID[hoveredId];
      const neighbourOfHovered = hNode?.engine.relationships.includes(node.engine.id) ?? false;
      const hNode2 = node.engine.relationships.includes(hoveredId);
      return neighbourOfHovered || hNode2 ? 0.9 : 0.15;
    }
    if (focusLayer !== null) {
      return node.engine.layer === focusLayer ? 1 : 0.13;
    }
    return 0.88;
  }

  function nodeR(id: string): number {
    return hoveredId === id ? NODE_R_HOVER : NODE_R;
  }

  // ── Tooltip render ───────────────────────────────────────────────────────

  function renderTooltip() {
    if (!tooltip) return null;
    const n = NODE_BY_ID[tooltip.id];
    if (!n) return null;

    const tw = 192;
    const th = 80;
    let tx = n.x + 15;
    let ty = n.y - th / 2;
    if (tx + tw > VW - 8) tx = n.x - tw - 15;
    if (ty < 4) ty = 4;
    if (ty + th > VH - 4) ty = VH - th - 4;

    const layerName = lang === "zh"
      ? LAYER_BY_ID[n.engine.layer].name.zh
      : LAYER_BY_ID[n.engine.layer].name.en;
    const engineName = lang === "zh" ? n.engine.name.zh : n.engine.name.en;
    const tagline = lang === "zh" ? n.engine.tagline.zh : n.engine.tagline.en;
    const roman = LAYER_BY_ID[n.engine.layer].roman;

    return (
      <foreignObject x={tx} y={ty} width={tw} height={th + 16} style={{ overflow: "visible" }}>
        <div>
          <div
            style={{
              background: "linear-gradient(155deg, rgba(20,27,52,0.92), rgba(8,11,24,0.97))",
              border: `1px solid ${n.color}44`,
              borderRadius: 10,
              padding: "8px 11px",
              backdropFilter: "blur(10px)",
              boxShadow: `0 0 22px -8px ${n.color}70`,
              pointerEvents: "none",
              maxWidth: tw,
            }}
          >
            <p
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 9,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: n.color,
                margin: "0 0 3px",
              }}
            >
              {roman} {layerName}
            </p>
            <p
              style={{
                fontFamily: lang === "zh"
                  ? "Noto Sans SC, sans-serif"
                  : "Sora, ui-sans-serif, system-ui, sans-serif",
                fontWeight: 600,
                fontSize: 11.5,
                color: "#e7ecfa",
                lineHeight: 1.25,
                margin: "0 0 4px",
              }}
            >
              {engineName}
            </p>
            <p
              style={{
                fontFamily: lang === "zh"
                  ? "Noto Sans SC, sans-serif"
                  : "Manrope, ui-sans-serif, sans-serif",
                fontSize: 9.5,
                color: "#8593ba",
                lineHeight: 1.45,
                margin: 0,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical" as const,
                overflow: "hidden",
              }}
            >
              {tagline}
            </p>
          </div>
        </div>
      </foreignObject>
    );
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <section className="relative w-full select-none">
      {/* Layer legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center px-4 pt-1 pb-4">
        {LAYERS.map((layer) => {
          const active = focusLayer === layer.id;
          const dimmed = focusLayer !== null && !active;
          return (
            <button
              key={layer.id}
              onClick={() => setFocusLayer(active ? null : layer.id)}
              className="flex items-center gap-1.5 transition"
              aria-pressed={active}
              style={{ opacity: dimmed ? 0.3 : 1 }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: layer.color,
                  boxShadow: active ? `0 0 8px 3px ${layer.color}80` : "none",
                  transition: "box-shadow 0.2s",
                  flexShrink: 0,
                }}
              />
              <span
                className="label-mono"
                style={{
                  color: active ? layer.color : undefined,
                  transition: "color 0.2s",
                }}
              >
                {layer.roman}&nbsp;
                {lang === "zh" ? layer.name.zh : layer.name.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* SVG constellation */}
      <div style={{ width: "100%", height: 620 }}>
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          width="100%"
          height="100%"
          style={{ display: "block", overflow: "visible" }}
          aria-label={lang === "zh" ? "文明引擎知识图谱" : "Civilization Engine Knowledge Graph"}
        >
          <defs>
            {LAYERS.map((layer) => (
              <filter
                key={layer.id}
                id={`kg-glow-${layer.id}`}
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>

          {/* Outer orbit ring */}
          <circle
            cx={CX}
            cy={CY}
            r={RING_R}
            fill="none"
            stroke="#8593ba"
            strokeWidth="0.5"
            strokeDasharray="3 10"
            opacity={ringOp}
          />

          {/* Per-layer cluster guides */}
          {LAYERS.map((layer) => {
            const cc = clusterCenter(layer.index);
            const active = focusLayer === layer.id;
            const dimmed = focusLayer !== null && !active;
            return (
              <circle
                key={layer.id}
                cx={cc.x}
                cy={cc.y}
                r={CLUSTER_R + 8}
                fill="none"
                stroke={layer.color}
                strokeWidth="0.6"
                opacity={dimmed ? 0.04 : active ? 0.28 : 0.1}
                style={{ transition: "opacity 0.22s" }}
              />
            );
          })}

          {/* Spoke lines from cluster centre to ring centre — very faint */}
          {LAYERS.map((layer) => {
            const cc = clusterCenter(layer.index);
            return (
              <line
                key={layer.id}
                x1={cc.x}
                y1={cc.y}
                x2={CX}
                y2={CY}
                stroke={layer.color}
                strokeWidth="0.4"
                opacity={
                  focusLayer
                    ? focusLayer === layer.id ? 0.12 : 0.02
                    : 0.05
                }
                style={{ transition: "opacity 0.22s" }}
              />
            );
          })}

          {/* Edges */}
          <g>
            {EDGES.map((edge, i) => {
              const op = edgeOpacity(edge);
              const cl = edgeColor(edge);
              const w = edgeWidth(edge);
              const isActive = hoveredId !== null && edgeTouchesNode(edge, hoveredId);
              return (
                <line
                  key={i}
                  x1={edge.ax}
                  y1={edge.ay}
                  x2={edge.bx}
                  y2={edge.by}
                  stroke={cl}
                  strokeWidth={w}
                  opacity={op}
                  className={isActive ? "flow" : undefined}
                  style={{ transition: "opacity 0.2s, stroke 0.2s" }}
                />
              );
            })}
          </g>

          {/* Nodes */}
          <g>
            {NODES.map((node, i) => {
              const op = nodeOpacity(node);
              const r = nodeR(node.engine.id);
              const isHovered = hoveredId === node.engine.id;
              const twinkleClass = twinkleReady && !hoveredId && !focusLayer ? "twinkle" : undefined;
              const twinkleDelay = twinkleReady ? twinkleDelays.current[i] ?? 0 : 0;

              return (
                <g
                  key={node.engine.id}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => {
                    setHoveredId(node.engine.id);
                    setTooltip({ id: node.engine.id, x: node.x, y: node.y });
                  }}
                  onMouseLeave={() => {
                    setHoveredId(null);
                    setTooltip(null);
                  }}
                  onClick={() => open(node.engine.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={node.engine.name[lang]}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") open(node.engine.id);
                  }}
                >
                  {/* Ambient halo (twinkles when idle) */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r + 6}
                    fill={node.color}
                    opacity={isHovered ? 0.24 : 0.07}
                    className={twinkleClass}
                    style={{ animationDelay: `${twinkleDelay}s`, transition: "opacity 0.2s" }}
                  />
                  {/* Main node */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    fill={node.color}
                    opacity={op}
                    filter={isHovered ? `url(#kg-glow-${node.engine.layer})` : undefined}
                    style={{ transition: "opacity 0.18s, r 0.12s" }}
                  />
                  {/* Inner dot for depth */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={2.2}
                    fill="#05070f"
                    opacity={op * 0.55}
                    style={{ pointerEvents: "none" }}
                  />
                </g>
              );
            })}
          </g>

          {/* Layer roman numerals at cluster perimeter */}
          {LAYERS.map((layer) => {
            const cc = clusterCenter(layer.index);
            const angle = ((layer.index - 1) / 8) * 2 * Math.PI - Math.PI / 2;
            const labelR = CLUSTER_R + 24;
            const lx = cc.x + labelR * Math.cos(angle);
            const ly = cc.y + labelR * Math.sin(angle);
            const cosA = Math.cos(angle);
            const anchor: "middle" | "start" | "end" =
              Math.abs(cosA) < 0.25 ? "middle" : cosA > 0 ? "start" : "end";
            const active = focusLayer === layer.id;
            const dimmed = focusLayer !== null && !active;

            return (
              <text
                key={layer.id}
                x={lx}
                y={ly + 3.5}
                textAnchor={anchor}
                fontSize="9"
                fill={layer.color}
                opacity={dimmed ? 0.12 : active ? 1 : 0.52}
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.2em"
                style={{ textTransform: "uppercase", transition: "opacity 0.2s", pointerEvents: "none" }}
              >
                {layer.roman}
              </text>
            );
          })}

          {/* Tooltip */}
          {renderTooltip()}
        </svg>
      </div>

      {/* Hint */}
      <p
        style={{
          textAlign: "center",
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "0.57rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#8593ba",
          opacity: 0.38,
          paddingBottom: 12,
          margin: 0,
        }}
      >
        {lang === "zh"
          ? "悬停以追踪连接，点击任意引擎打开"
          : "Hover to trace connections · click any engine to open it"}
      </p>
    </section>
  );
}
