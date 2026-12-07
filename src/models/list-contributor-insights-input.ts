import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContributorInsightsInput = {
  /**
   * The name of the table. You can also provide the Amazon Resource Name (ARN) of the table in this
   * parameter.
   */
  tableName?: string;
  /** A token to for the desired page, if there is one. */
  nextToken?: string;
  /** Maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContributorInsightsInputSchema: Schema<ListContributorInsightsInput> =
  s.object<ListContributorInsightsInput>(
    {
      tableName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        tableName: "TableName",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
