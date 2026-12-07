import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExportsInput = {
  /** The Amazon Resource Name (ARN) associated with the exported table. */
  tableArn?: string;
  /** Maximum number of results to return per page. */
  maxResults?: number;
  /**
   * An optional string that, if supplied, must be copied from the output of a previous call to
   * ListExports. When provided in this manner, the API fetches the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsInputSchema: Schema<ListExportsInput> = s.object<ListExportsInput>(
  {
    tableArn: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tableArn: "TableArn",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
