import { Bi } from "../components/lang";
import { LayerId } from "./manifest";

/** The seven-part structure every engine page carries. */
export type EngineDetail = {
  tagline: Bi;        // one-line essence
  whatIs: Bi;         // What is it?
  whyExists: Bi;      // Why does it exist?
  howWorks: Bi;       // How does it work?
  history: Bi;        // Historical evolution
  current: Bi;        // Current state
  future: Bi;         // Future possibilities
  relationships: string[]; // ids of 3–6 related engines (may cross layers)
};

/** A fully-resolved engine = manifest stub + detail. */
export type Engine = {
  id: string;
  layer: LayerId;
  name: Bi;
  live?: string;
} & EngineDetail;

export type DetailMap = Record<string, EngineDetail>;
