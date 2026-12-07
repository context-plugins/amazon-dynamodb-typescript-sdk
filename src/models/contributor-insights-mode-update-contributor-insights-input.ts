import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to track all access and throttled events or throttled events only for the
 * DynamoDB table or index.
 */
export const ContributorInsightsModeUpdateContributorInsightsInput = {
  AccessedAndThrottledKeys: "ACCESSED_AND_THROTTLED_KEYS",
  ThrottledKeys: "THROTTLED_KEYS",
} as const;
export type ContributorInsightsModeUpdateContributorInsightsInput =
  | (typeof ContributorInsightsModeUpdateContributorInsightsInput)[keyof typeof ContributorInsightsModeUpdateContributorInsightsInput]
  | (string & {});

export const contributorInsightsModeUpdateContributorInsightsInputSchema: EnumSchema<ContributorInsightsModeUpdateContributorInsightsInput> =
  s.enumOf<ContributorInsightsModeUpdateContributorInsightsInput>(
    ContributorInsightsModeUpdateContributorInsightsInput,
  );
