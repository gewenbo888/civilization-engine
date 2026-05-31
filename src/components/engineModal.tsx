"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type EngineModalCtx = {
  openId: string | null;
  open: (id: string) => void;
  close: () => void;
};

const Ctx = createContext<EngineModalCtx>({
  openId: null,
  open: () => {},
  close: () => {},
});

export function EngineModalProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <Ctx.Provider value={{ openId, open: (id) => setOpenId(id), close: () => setOpenId(null) }}>
      {children}
    </Ctx.Provider>
  );
}

/** Shared across KnowledgeGraph, EngineExplorer, GlobalSearch and EngineDetail.
 *  Call open(engineId) to surface the seven-part detail modal for any engine. */
export function useEngineModal() {
  return useContext(Ctx);
}
