import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode of CloudWatch Contributor Insights for DynamoDB that determines which events are
 * emitted. Can be set to track all access and throttled events or throttled events only.
 */
export const ContributorInsightsModeDescribeContributorInsightsOutput = {
  AccessedAndThrottledKeys: "ACCESSED_AND_THROTTLED_KEYS",
  ThrottledKeys: "THROTTLED_KEYS",
} as const;
export type ContributorInsightsModeDescribeContributorInsightsOutput =
  | (typeof ContributorInsightsModeDescribeContributorInsightsOutput)[keyof typeof ContributorInsightsModeDescribeContributorInsightsOutput]
  | (string & {});

export const contributorInsightsModeDescribeContributorInsightsOutputSchema: EnumSchema<ContributorInsightsModeDescribeContributorInsightsOutput> =
  s.enumOf<ContributorInsightsModeDescribeContributorInsightsOutput>(
    ContributorInsightsModeDescribeContributorInsightsOutput,
  );
