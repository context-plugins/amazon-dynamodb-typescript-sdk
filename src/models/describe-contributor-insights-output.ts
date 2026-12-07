import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contributorInsightsModeDescribeContributorInsightsOutputSchema,
  type ContributorInsightsModeDescribeContributorInsightsOutput,
} from "./contributor-insights-mode-describe-contributor-insights-output.js";
import {
  contributorInsightsStatusDescribeContributorInsightsOutputSchema,
  type ContributorInsightsStatusDescribeContributorInsightsOutput,
} from "./contributor-insights-status-describe-contributor-insights-output.js";
import { failureExceptionSchema, type FailureException } from "./failure-exception.js";

export type DescribeContributorInsightsOutput = {
  /** The name of the table being described. */
  tableName?: string;
  /** The name of the global secondary index being described. */
  indexName?: string;
  /** List of names of the associated contributor insights rules. */
  contributorInsightsRuleList?: string[];
  /** Current status of contributor insights. */
  contributorInsightsStatus?: ContributorInsightsStatusDescribeContributorInsightsOutput;
  /** Timestamp of the last time the status was changed. */
  lastUpdateDateTime?: Date;
  failureException?: FailureException;
  /**
   * The mode of CloudWatch Contributor Insights for DynamoDB that determines which events are
   * emitted. Can be set to track all access and throttled events or throttled events only.
   */
  contributorInsightsMode?: ContributorInsightsModeDescribeContributorInsightsOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContributorInsightsOutputSchema: Schema<DescribeContributorInsightsOutput> =
  s.object<DescribeContributorInsightsOutput>(
    {
      tableName: s.optional(s.string()),
      indexName: s.optional(s.string()),
      contributorInsightsRuleList: s.optional(s.array(s.string())),
      contributorInsightsStatus: s.optional(
        s.lazy(() => contributorInsightsStatusDescribeContributorInsightsOutputSchema),
      ),
      lastUpdateDateTime: s.optional(s.dateTime()),
      failureException: s.optional(s.lazy(() => failureExceptionSchema)),
      contributorInsightsMode: s.optional(
        s.lazy(() => contributorInsightsModeDescribeContributorInsightsOutputSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        indexName: "IndexName",
        contributorInsightsRuleList: "ContributorInsightsRuleList",
        contributorInsightsStatus: "ContributorInsightsStatus",
        lastUpdateDateTime: "LastUpdateDateTime",
        failureException: "FailureException",
        contributorInsightsMode: "ContributorInsightsMode",
      },
    },
    { additionalProperties: s.json() },
  );
