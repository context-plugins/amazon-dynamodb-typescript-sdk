import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBulkOperationsInput = {
  /**
   * The maximum number of bulk operation summaries to return in one page. If you don't specify a
   * value, DynamoDB uses 10.
   */
  maxResults?: number;
  /**
   * An optional string that, if supplied, must be copied from the output of a previous call to
   * ListBulkOperations. When provided in this manner, the API fetches the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBulkOperationsInputSchema: Schema<ListBulkOperationsInput> =
  s.object<ListBulkOperationsInput>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
