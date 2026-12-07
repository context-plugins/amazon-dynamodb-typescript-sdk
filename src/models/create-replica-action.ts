import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateReplicaAction = {
  /** The Region of the replica to be added. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicaActionSchema: Schema<CreateReplicaAction> = s.object<CreateReplicaAction>(
  {
    regionName: s.string(),
    _keysMap: {
      regionName: "RegionName",
    },
  },
  { additionalProperties: s.json() },
);
