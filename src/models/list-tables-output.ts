import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTablesOutput = {
  /**
   * The names of the tables associated with the current account at the current endpoint. The
   * maximum size of this array is 100. If LastEvaluatedTableName also appears in the output, you
   * can use this value as the ExclusiveStartTableName parameter in a subsequent ListTables request
   * and obtain the next page of results.
   */
  tableNames?: string[];
  /**
   * The name of the last table in the current page of results. Use this value as the
   * ExclusiveStartTableName in a new request to obtain the next page of results, until all the
   * table names are returned. If you do not receive a LastEvaluatedTableName value in the response,
   * this means that there are no more table names to be retrieved.
   */
  lastEvaluatedTableName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTablesOutputSchema: Schema<ListTablesOutput> = s.object<ListTablesOutput>(
  {
    tableNames: s.optional(s.array(s.string())),
    lastEvaluatedTableName: s.optional(s.string()),
    _keysMap: {
      tableNames: "TableNames",
      lastEvaluatedTableName: "LastEvaluatedTableName",
    },
  },
  { additionalProperties: s.json() },
);
