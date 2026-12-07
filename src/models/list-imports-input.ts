import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListImportsInput = {
  /** The Amazon Resource Name (ARN) associated with the table that was imported to. */
  tableArn?: string;
  /** The number of ImportSummary objects returned in a single page. */
  pageSize?: number;
  /**
   * An optional string that, if supplied, must be copied from the output of a previous call to
   * ListImports. When provided in this manner, the API fetches the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsInputSchema: Schema<ListImportsInput> = s.object<ListImportsInput>(
  {
    tableArn: s.optional(s.string()),
    pageSize: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tableArn: "TableArn",
      pageSize: "PageSize",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
