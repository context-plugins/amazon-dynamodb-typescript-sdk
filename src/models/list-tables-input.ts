import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTablesInput = {
  /**
   * The first table name that this operation will evaluate. Use the value that was returned for
   * LastEvaluatedTableName in a previous operation, so that you can obtain the next page of
   * results.
   */
  exclusiveStartTableName?: string;
  /**
   * A maximum number of table names to return. If this parameter is not specified, the limit is
   * 100.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTablesInputSchema: Schema<ListTablesInput> = s.object<ListTablesInput>(
  {
    exclusiveStartTableName: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      exclusiveStartTableName: "ExclusiveStartTableName",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
