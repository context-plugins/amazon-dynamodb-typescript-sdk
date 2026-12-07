import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicaSchema, type Replica } from "./replica.js";

export type CreateGlobalTableInput = {
  /** The global table name. */
  globalTableName: string;
  /** The Regions where the global table needs to be created. */
  replicationGroup: Replica[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalTableInputSchema: Schema<CreateGlobalTableInput> = s.object<CreateGlobalTableInput>(
  {
    globalTableName: s.string(),
    replicationGroup: s.array(s.lazy(() => replicaSchema)),
    _keysMap: {
      globalTableName: "GlobalTableName",
      replicationGroup: "ReplicationGroup",
    },
  },
  { additionalProperties: s.json() },
);
