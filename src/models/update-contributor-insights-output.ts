import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contributorInsightsModeUpdateContributorInsightsOutputSchema,
  type ContributorInsightsModeUpdateContributorInsightsOutput,
} from "./contributor-insights-mode-update-contributor-insights-output.js";
import {
  contributorInsightsStatusUpdateContributorInsightsOutputSchema,
  type ContributorInsightsStatusUpdateContributorInsightsOutput,
} from "./contributor-insights-status-update-contributor-insights-output.js";

export type UpdateContributorInsightsOutput = {
  /** The name of the table. */
  tableName?: string;
  /** The name of the global secondary index, if applicable. */
  indexName?: string;
  /** The status of contributor insights */
  contributorInsightsStatus?: ContributorInsightsStatusUpdateContributorInsightsOutput;
  /**
   * The updated mode of CloudWatch Contributor Insights that determines whether to monitor all
   * access and throttled events or to track throttled events exclusively.
   */
  contributorInsightsMode?: ContributorInsightsModeUpdateContributorInsightsOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContributorInsightsOutputSchema: Schema<UpdateContributorInsightsOutput> =
  s.object<UpdateContributorInsightsOutput>(
    {
      tableName: s.optional(s.string()),
      indexName: s.optional(s.string()),
      contributorInsightsStatus: s.optional(
        s.lazy(() => contributorInsightsStatusUpdateContributorInsightsOutputSchema),
      ),
      contributorInsightsMode: s.optional(
        s.lazy(() => contributorInsightsModeUpdateContributorInsightsOutputSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        indexName: "IndexName",
        contributorInsightsStatus: "ContributorInsightsStatus",
        contributorInsightsMode: "ContributorInsightsMode",
      },
    },
    { additionalProperties: s.json() },
  );
