import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated mode of CloudWatch Contributor Insights that determines whether to monitor all access
 * and throttled events or to track throttled events exclusively.
 */
export const ContributorInsightsModeUpdateContributorInsightsOutput = {
  AccessedAndThrottledKeys: "ACCESSED_AND_THROTTLED_KEYS",
  ThrottledKeys: "THROTTLED_KEYS",
} as const;
export type ContributorInsightsModeUpdateContributorInsightsOutput =
  | (typeof ContributorInsightsModeUpdateContributorInsightsOutput)[keyof typeof ContributorInsightsModeUpdateContributorInsightsOutput]
  | (string & {});

export const contributorInsightsModeUpdateContributorInsightsOutputSchema: EnumSchema<ContributorInsightsModeUpdateContributorInsightsOutput> =
  s.enumOf<ContributorInsightsModeUpdateContributorInsightsOutput>(
    ContributorInsightsModeUpdateContributorInsightsOutput,
  );
