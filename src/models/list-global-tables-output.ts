import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalTableSchema, type GlobalTable } from "./global-table.js";

export type ListGlobalTablesOutput = {
  /** List of global table names. */
  globalTables?: GlobalTable[];
  /** Last evaluated global table name. */
  lastEvaluatedGlobalTableName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGlobalTablesOutputSchema: Schema<ListGlobalTablesOutput> = s.object<ListGlobalTablesOutput>(
  {
    globalTables: s.optional(s.array(s.lazy(() => globalTableSchema))),
    lastEvaluatedGlobalTableName: s.optional(s.string()),
    _keysMap: {
      globalTables: "GlobalTables",
      lastEvaluatedGlobalTableName: "LastEvaluatedGlobalTableName",
    },
  },
  { additionalProperties: s.json() },
);
