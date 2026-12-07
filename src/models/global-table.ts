import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicaSchema, type Replica } from "./replica.js";

export type GlobalTable = {
  /** The global table name. */
  globalTableName?: string;
  /** The Regions where the global table has replicas. */
  replicationGroup?: Replica[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableSchema: Schema<GlobalTable> = s.object<GlobalTable>(
  {
    globalTableName: s.optional(s.string()),
    replicationGroup: s.optional(s.array(s.lazy(() => replicaSchema))),
    _keysMap: {
      globalTableName: "GlobalTableName",
      replicationGroup: "ReplicationGroup",
    },
  },
  { additionalProperties: s.json() },
);
