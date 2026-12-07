import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeContributorInsightsInput = {
  /**
   * The name of the table to describe. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /** The name of the global secondary index to describe, if applicable. */
  indexName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContributorInsightsInputSchema: Schema<DescribeContributorInsightsInput> =
  s.object<DescribeContributorInsightsInput>(
    {
      tableName: s.string(),
      indexName: s.optional(s.string()),
      _keysMap: {
        tableName: "TableName",
        indexName: "IndexName",
      },
    },
    { additionalProperties: s.json() },
  );
