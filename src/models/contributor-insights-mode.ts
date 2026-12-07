import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the current mode of CloudWatch Contributor Insights, specifying whether it tracks all
 * access and throttled events or throttled events only for the DynamoDB table or index.
 */
export const ContributorInsightsMode = {
  AccessedAndThrottledKeys: "ACCESSED_AND_THROTTLED_KEYS",
  ThrottledKeys: "THROTTLED_KEYS",
} as const;
export type ContributorInsightsMode =
  | (typeof ContributorInsightsMode)[keyof typeof ContributorInsightsMode]
  | (string & {});

export const contributorInsightsModeSchema: EnumSchema<ContributorInsightsMode> =
  s.enumOf<ContributorInsightsMode>(ContributorInsightsMode);
