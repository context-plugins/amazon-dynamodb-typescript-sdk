import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contributorInsightsModeSchema, type ContributorInsightsMode } from "./contributor-insights-mode.js";
import {
  contributorInsightsStatusSchema,
  type ContributorInsightsStatus,
} from "./contributor-insights-status.js";

export type ContributorInsightsSummary = {
  /** Name of the table associated with the summary. */
  tableName?: string;
  /** Name of the index associated with the summary, if any. */
  indexName?: string;
  /**
   * Describes the current status for contributor insights for the given table and index, if
   * applicable.
   */
  contributorInsightsStatus?: ContributorInsightsStatus;
  /**
   * Indicates the current mode of CloudWatch Contributor Insights, specifying whether it tracks all
   * access and throttled events or throttled events only for the DynamoDB table or index.
   */
  contributorInsightsMode?: ContributorInsightsMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contributorInsightsSummarySchema: Schema<ContributorInsightsSummary> =
  s.object<ContributorInsightsSummary>(
    {
      tableName: s.optional(s.string()),
      indexName: s.optional(s.string()),
      contributorInsightsStatus: s.optional(s.lazy(() => contributorInsightsStatusSchema)),
      contributorInsightsMode: s.optional(s.lazy(() => contributorInsightsModeSchema)),
      _keysMap: {
        tableName: "TableName",
        indexName: "IndexName",
        contributorInsightsStatus: "ContributorInsightsStatus",
        contributorInsightsMode: "ContributorInsightsMode",
      },
    },
    { additionalProperties: s.json() },
  );
