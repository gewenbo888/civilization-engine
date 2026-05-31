"use client";

import { useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { ENGINE_BY_ID } from "../data/engines";
import { LAYER_BY_ID } from "../data/manifest";
import { useEngineModal } from "./engineModal";

/* ─── Section label ─────────────────────────────────────────── */
function SectionLabel({ en, zh }: { en: string; zh: string }) {
  const { lang } = useLang();
  return (
    <p className="label-mono mb-2 opacity-70">
      {lang === "zh" ? zh : en}
    </p>
  );
}

/* ─── Hairline divider ──────────────────────────────────────── */
function Hairline() {
  return <div className="my-6 h-px w-full" style={{ background: "rgba(188,198,228,0.08)" }} />;
}

/* ─── Relationship chip ─────────────────────────────────────── */
function RelChip({ rid, onOpen }: { rid: string; onOpen: (id: string) => void }) {
  const r = ENGINE_BY_ID[rid];
  if (!r) return null;
  const layerColor = LAYER_BY_ID[r.layer]?.color ?? "#8593ba";
  return (
    <button
      onClick={() => onOpen(rid)}
      className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-sm text-ghost-100 transition-all hover:border-white/25 hover:bg-white/5 active:scale-95"
      style={{ fontFamily: "inherit" }}
    >
      <span
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ background: layerColor }}
        aria-hidden="true"
      />
      <T v={r.name} />
    </button>
  );
}

/* ─── Main component ────────────────────────────────────────── */
export default function EngineDetail() {
  const { openId, open, close } = useEngineModal();
  const { lang } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);

  /* Close on Escape */
  useEffect(() => {
    if (!openId) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openId, close]);

  /* Scroll panel to top whenever the open engine changes */
  useEffect(() => {
    if (openId && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [openId]);

  /* Guard: no engine open or id not found */
  if (!openId || !ENGINE_BY_ID[openId]) return null;

  const e = ENGINE_BY_ID[openId];
  const layer = LAYER_BY_ID[e.layer];
  const layerColor = layer?.color ?? "#e8c24a";

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(5,7,15,0.78)", backdropFilter: "blur(8px)" }}
      onClick={close}
      aria-modal="true"
      role="dialog"
      aria-label={e.name[lang]}
    >
      {/* Panel */}
      <div
        ref={panelRef}
        className="terminal holo rise-in relative w-full max-w-[760px] overflow-y-auto rounded-2xl"
        style={{
          maxHeight: "88vh",
          borderTop: `2px solid ${layerColor}`,
          boxShadow: `0 0 80px -20px ${layerColor}33, 0 32px 80px -16px rgba(5,7,15,0.9)`,
        }}
        onClick={(ev) => ev.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ghost-300 transition hover:border-white/30 hover:text-ghost-100 active:scale-90"
          style={{ fontFamily: "inherit", fontSize: "1.1rem", lineHeight: 1 }}
        >
          &#215;
        </button>

        {/* ── HEADER ──────────────────────────────────────────── */}
        <div className="px-8 pb-5 pt-8">
          {/* Layer badge */}
          {layer && (
            <p
              className="label-mono mb-4"
              style={{ color: layerColor, opacity: 0.9 }}
            >
              {lang === "zh"
                ? `层级 ${layer.roman} · ${layer.name.zh}`
                : `LAYER ${layer.roman} · ${layer.name.en}`}
            </p>
          )}

          {/* Engine name */}
          <h2 className="display mb-2 text-3xl leading-tight text-ghost-100 sm:text-4xl">
            <T v={e.name} />
          </h2>

          {/* Tagline */}
          <p className="text-base italic leading-relaxed text-ghost-300">
            <T v={e.tagline} />
          </p>

          {/* Live link pill */}
          {e.live && (
            <a
              href={e.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/8 px-4 py-1.5 text-sm transition hover:border-gold-500/60 hover:bg-gold-500/15"
              style={{ color: "#f7e4a6", textDecoration: "none" }}
            >
              {lang === "zh" ? "访问独立站点 ↗" : "Live engine ↗"}
            </a>
          )}
        </div>

        {/* ── SEVEN SECTIONS ──────────────────────────────────── */}
        <div className="px-8 pb-10">
          <Hairline />

          {/* 1 · What is it */}
          <div>
            <SectionLabel en="What is it" zh="这是什么" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.whatIs} />
            </p>
          </div>

          <Hairline />

          {/* 2 · Why it exists */}
          <div>
            <SectionLabel en="Why it exists" zh="为何存在" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.whyExists} />
            </p>
          </div>

          <Hairline />

          {/* 3 · How it works */}
          <div>
            <SectionLabel en="How it works" zh="如何运作" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.howWorks} />
            </p>
          </div>

          <Hairline />

          {/* 4 · Historical evolution */}
          <div>
            <SectionLabel en="Historical evolution" zh="历史演化" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.history} />
            </p>
          </div>

          <Hairline />

          {/* 5 · Current state */}
          <div>
            <SectionLabel en="Current state" zh="当前状态" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.current} />
            </p>
          </div>

          <Hairline />

          {/* 6 · Future possibilities */}
          <div>
            <SectionLabel en="Future possibilities" zh="未来可能" />
            <p className="leading-relaxed text-ghost-100">
              <T v={e.future} />
            </p>
          </div>

          {/* 7 · Relationships */}
          {e.relationships.length > 0 && (
            <>
              <Hairline />
              <div>
                <SectionLabel en="Connected engines" zh="关联引擎" />
                <div className="flex flex-wrap gap-2 pt-1">
                  {e.relationships.map((rid) => (
                    <RelChip key={rid} rid={rid} onOpen={open} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
