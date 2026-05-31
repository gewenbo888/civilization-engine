"use client";

import { useState, useRef, useCallback, useEffect, KeyboardEvent } from "react";
import { T, useLang } from "./lang";
import type { Bi } from "./lang";
import { ENGINES } from "../data/engines";
import { LAYER_BY_ID } from "../data/manifest";
import { useEngineModal } from "./engineModal";
import type { Engine } from "../data/types";

// ── constants ──────────────────────────────────────────────────────────────

const PLACEHOLDER: Bi = {
  en: "Search 80 engines across 8 layers…",
  zh: "搜索 8 层 · 80 个引擎……",
};

const CHIPS: Array<{ en: string; zh: string; q: string }> = [
  { en: "consciousness", zh: "意识",   q: "consciousness" },
  { en: "quantum",       zh: "量子",   q: "quantum"       },
  { en: "civilization",  zh: "文明",   q: "civilization"  },
  { en: "fusion",        zh: "聚变",   q: "fusion"        },
  { en: "privacy",       zh: "隐私",   q: "privacy"       },
];

const EMPTY: Bi = {
  en: "No engines found — try a different term.",
  zh: "未找到引擎，请尝试其他关键词。",
};

const HINT: Bi = {
  en: "Try a topic, layer, or engine name.",
  zh: "输入主题、层名或引擎名称。",
};

const MAX_RESULTS = 12;

// ── ranking ────────────────────────────────────────────────────────────────

type Scored = { engine: Engine; score: number };

function scoreEngine(e: Engine, q: string): number {
  const lq = q.toLowerCase();
  const hit = (s: string) => s.toLowerCase().includes(lq);

  const nameMatch = hit(e.name.en) || hit(e.name.zh);
  const taglineMatch = hit(e.tagline.en) || hit(e.tagline.zh);

  const layer = LAYER_BY_ID[e.layer];
  const layerMatch = layer
    ? hit(layer.name.en) || hit(layer.name.zh)
    : false;

  if (nameMatch) return 3;
  if (taglineMatch) return 2;
  if (layerMatch) return 1;
  return 0;
}

function search(q: string): Engine[] {
  if (!q.trim()) return [];
  const scored: Scored[] = ENGINES
    .map((e) => ({ engine: e, score: scoreEngine(e, q) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, MAX_RESULTS).map((s) => s.engine);
}

// ── icons ──────────────────────────────────────────────────────────────────

function IconSearch() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ width: "1rem", height: "1rem", flexShrink: 0 }}
    >
      <circle cx="8.5" cy="8.5" r="5" />
      <line x1="12.5" y1="12.5" x2="17" y2="17" />
    </svg>
  );
}

function IconClear() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      aria-hidden="true"
      style={{ width: "0.8rem", height: "0.8rem" }}
    >
      <line x1="3" y1="3" x2="13" y2="13" />
      <line x1="13" y1="3" x2="3" y2="13" />
    </svg>
  );
}

// ── result row ─────────────────────────────────────────────────────────────

type RowProps = {
  engine: Engine;
  highlighted: boolean;
  onSelect: () => void;
  onMouseEnter: () => void;
};

function ResultRow({ engine, highlighted, onSelect, onMouseEnter }: RowProps) {
  const layer = LAYER_BY_ID[engine.layer];
  const layerColor = layer?.color ?? "#8593ba";

  return (
    <button
      onClick={onSelect}
      onMouseEnter={onMouseEnter}
      aria-selected={highlighted}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        width: "100%",
        padding: "0.6rem 0.875rem",
        background: highlighted ? "rgba(232,194,74,0.07)" : "transparent",
        border: "none",
        borderRadius: "0.375rem",
        cursor: "pointer",
        textAlign: "left",
        transition: "background 120ms",
      }}
    >
      {/* layer color dot */}
      <span
        aria-hidden="true"
        style={{
          marginTop: "0.3rem",
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: layerColor,
          flexShrink: 0,
          boxShadow: `0 0 6px ${layerColor}66`,
        }}
      />

      <span style={{ display: "flex", flexDirection: "column", gap: "0.1rem", minWidth: 0, flex: 1 }}>
        {/* engine name */}
        <span
          className="display"
          style={{
            fontSize: "0.9rem",
            color: highlighted ? "#f7e4a6" : "#e7ecfa",
            fontWeight: 500,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            transition: "color 120ms",
          }}
        >
          <T v={engine.name} />
        </span>

        {/* layer label */}
        {layer && (
          <span
            className="label-mono"
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: layerColor,
              opacity: 0.8,
            }}
          >
            <T v={layer.name} />
          </span>
        )}

        {/* tagline */}
        <span
          style={{
            fontSize: "0.75rem",
            color: "#8593ba",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: 1.35,
          }}
        >
          <T v={engine.tagline} />
        </span>
      </span>
    </button>
  );
}

// ── main component ─────────────────────────────────────────────────────────

export default function GlobalSearch() {
  const { lang } = useLang();
  const modal = useEngineModal();

  const [q, setQ] = useState("");
  const [highlightIdx, setHighlightIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = search(q);
  const hasQuery = q.trim().length > 0;
  const hasResults = results.length > 0;

  // reset highlight when query changes
  useEffect(() => {
    setHighlightIdx(0);
  }, [q]);

  // scroll highlighted row into view
  useEffect(() => {
    if (!listRef.current) return;
    const row = listRef.current.querySelector<HTMLElement>(`[aria-selected="true"]`);
    if (row) row.scrollIntoView({ block: "nearest" });
  }, [highlightIdx]);

  const openEngine = useCallback(
    (engine: Engine) => {
      modal.open(engine.id);
      setQ("");
    },
    [modal]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (!hasResults) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightIdx((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        openEngine(results[highlightIdx]);
      } else if (e.key === "Escape") {
        setQ("");
        inputRef.current?.blur();
      }
    },
    [hasResults, results, highlightIdx, openEngine]
  );

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "42rem",
        margin: "0 auto",
        fontFamily: "var(--font-sans, system-ui, sans-serif)",
      }}
    >
      {/* ── input row ──────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.625rem",
          background: "#080b18",
          border: "1px solid rgba(232,194,74,0.18)",
          borderRadius: "0.5rem",
          padding: "0.55rem 0.875rem",
          boxShadow: "0 2px 16px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.03)",
          transition: "border-color 200ms",
        }}
      >
        <span style={{ color: "#8593ba", display: "flex", alignItems: "center" }}>
          <IconSearch />
        </span>

        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={PLACEHOLDER[lang]}
          aria-label={PLACEHOLDER[lang]}
          spellCheck={false}
          autoComplete="off"
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#e7ecfa",
            fontSize: "0.88rem",
            lineHeight: 1.4,
            caretColor: "#e8c24a",
          }}
        />

        {hasQuery && (
          <button
            onClick={() => { setQ(""); inputRef.current?.focus(); }}
            aria-label="Clear search"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#8593ba",
              display: "flex",
              alignItems: "center",
              padding: "0.1rem",
              borderRadius: "0.25rem",
            }}
          >
            <IconClear />
          </button>
        )}
      </div>

      {/* ── dropdown panel ─────────────────────────────────── */}
      {hasQuery && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            background: "#080b18",
            border: "1px solid rgba(232,194,74,0.15)",
            borderRadius: "0.5rem",
            boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.03) inset",
            overflow: "hidden",
            zIndex: 50,
          }}
        >
          {hasResults ? (
            <div
              ref={listRef}
              role="listbox"
              aria-label="Search results"
              style={{
                padding: "0.375rem",
                maxHeight: "22rem",
                overflowY: "auto",
                overflowX: "hidden",
              }}
            >
              {results.map((engine, i) => (
                <ResultRow
                  key={engine.id}
                  engine={engine}
                  highlighted={i === highlightIdx}
                  onSelect={() => openEngine(engine)}
                  onMouseEnter={() => setHighlightIdx(i)}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "1.25rem 1rem",
                color: "#8593ba",
                fontSize: "0.8rem",
                textAlign: "center",
              }}
            >
              <T v={EMPTY} />
            </div>
          )}

          {/* footer */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.05)",
              padding: "0.35rem 0.875rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <span className="mono" style={{ fontSize: "0.58rem", color: "#8593ba", opacity: 0.5 }}>
              {lang === "en"
                ? `${results.length} result${results.length !== 1 ? "s" : ""}`
                : `${results.length} 个结果`}
            </span>
            {hasResults && (
              <span className="mono" style={{ fontSize: "0.58rem", color: "#8593ba", opacity: 0.4, marginLeft: "auto" }}>
                {lang === "en" ? "↑↓ navigate · ↵ open" : "↑↓ 导航 · ↵ 打开"}
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── idle state: hint + chips ───────────────────────── */}
      {!hasQuery && (
        <div
          style={{
            marginTop: "0.75rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ fontSize: "0.72rem", color: "#8593ba", opacity: 0.55 }}>
            <T v={HINT} />
          </span>

          {CHIPS.map((chip) => (
            <button
              key={chip.q}
              onClick={() => {
                setQ(chip.q);
                inputRef.current?.focus();
              }}
              style={{
                background: "rgba(232,194,74,0.06)",
                border: "1px solid rgba(232,194,74,0.18)",
                borderRadius: "999px",
                padding: "0.18rem 0.65rem",
                fontSize: "0.7rem",
                color: "#e8c24a",
                cursor: "pointer",
                fontFamily: "var(--font-mono, monospace)",
                letterSpacing: "0.02em",
                transition: "background 150ms, border-color 150ms",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(232,194,74,0.12)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,194,74,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(232,194,74,0.06)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,194,74,0.18)";
              }}
            >
              {lang === "en" ? chip.en : `${chip.en} / ${chip.zh}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
