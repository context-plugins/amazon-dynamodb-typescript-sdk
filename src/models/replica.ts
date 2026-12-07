import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Replica = {
  /** The Region where the replica needs to be created. */
  regionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSchema: Schema<Replica> = s.object<Replica>(
  {
    regionName: s.optional(s.string()),
    _keysMap: {
      regionName: "RegionName",
    },
  },
  { additionalProperties: s.json() },
);
