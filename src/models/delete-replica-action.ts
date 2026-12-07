import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicaAction = {
  /** The Region of the replica to be removed. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicaActionSchema: Schema<DeleteReplicaAction> = s.object<DeleteReplicaAction>(
  {
    regionName: s.string(),
    _keysMap: {
      regionName: "RegionName",
    },
  },
  { additionalProperties: s.json() },
);
