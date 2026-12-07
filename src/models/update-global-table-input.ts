import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicaUpdateSchema, type ReplicaUpdate } from "./replica-update.js";

export type UpdateGlobalTableInput = {
  /** The global table name. */
  globalTableName: string;
  /** A list of Regions that should be added or removed from the global table. */
  replicaUpdates: ReplicaUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGlobalTableInputSchema: Schema<UpdateGlobalTableInput> = s.object<UpdateGlobalTableInput>(
  {
    globalTableName: s.string(),
    replicaUpdates: s.array(s.lazy(() => replicaUpdateSchema)),
    _keysMap: {
      globalTableName: "GlobalTableName",
      replicaUpdates: "ReplicaUpdates",
    },
  },
  { additionalProperties: s.json() },
);
