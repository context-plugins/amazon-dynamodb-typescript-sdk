import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of contributor insights. */
export const ContributorInsightsStatusDescribeContributorInsightsOutput = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  Failed: "FAILED",
} as const;
export type ContributorInsightsStatusDescribeContributorInsightsOutput =
  | (typeof ContributorInsightsStatusDescribeContributorInsightsOutput)[keyof typeof ContributorInsightsStatusDescribeContributorInsightsOutput]
  | (string & {});

export const contributorInsightsStatusDescribeContributorInsightsOutputSchema: EnumSchema<ContributorInsightsStatusDescribeContributorInsightsOutput> =
  s.enumOf<ContributorInsightsStatusDescribeContributorInsightsOutput>(
    ContributorInsightsStatusDescribeContributorInsightsOutput,
  );
