import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGlobalTablesInput = {
  /** The first global table name that this operation will evaluate. */
  exclusiveStartGlobalTableName?: string;
  /**
   * The maximum number of table names to return, if the parameter is not specified DynamoDB
   * defaults to 100. If the number of global tables DynamoDB finds reaches this limit, it stops the
   * operation and returns the table names collected up to that point, with a table name in the
   * LastEvaluatedGlobalTableName to apply in a subsequent operation to the
   * ExclusiveStartGlobalTableName parameter.
   */
  limit?: number;
  /** Lists the global tables in a specific Region. */
  regionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGlobalTablesInputSchema: Schema<ListGlobalTablesInput> = s.object<ListGlobalTablesInput>(
  {
    exclusiveStartGlobalTableName: s.optional(s.string()),
    limit: s.optional(s.int()),
    regionName: s.optional(s.string()),
    _keysMap: {
      exclusiveStartGlobalTableName: "ExclusiveStartGlobalTableName",
      limit: "Limit",
      regionName: "RegionName",
    },
  },
  { additionalProperties: s.json() },
);
