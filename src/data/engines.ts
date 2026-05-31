import { ENGINE_STUBS, LAYERS, LayerId } from "./manifest";
import { Engine, DetailMap } from "./types";
import { realityDetails } from "./details/reality";
import { lifeDetails } from "./details/life";
import { intelligenceDetails } from "./details/intelligence";
import { digitalDetails } from "./details/digital";
import { technologyDetails } from "./details/technology";
import { societyDetails } from "./details/society";
import { civilizationDetails } from "./details/civilization";
import { futureDetails } from "./details/future";

const DETAILS: DetailMap = {
  ...realityDetails,
  ...lifeDetails,
  ...intelligenceDetails,
  ...digitalDetails,
  ...technologyDetails,
  ...societyDetails,
  ...civilizationDetails,
  ...futureDetails,
};

export const ENGINES: Engine[] = ENGINE_STUBS.map((s) => {
  const d = DETAILS[s.id];
  if (!d) throw new Error(`Missing detail for engine: ${s.id}`);
  return { ...s, ...d };
});

export const ENGINE_BY_ID: Record<string, Engine> =
  Object.fromEntries(ENGINES.map((e) => [e.id, e]));

export const ENGINES_BY_LAYER: Record<LayerId, Engine[]> =
  Object.fromEntries(
    LAYERS.map((l) => [l.id, ENGINES.filter((e) => e.layer === l.id)])
  ) as Record<LayerId, Engine[]>;
