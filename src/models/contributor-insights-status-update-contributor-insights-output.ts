import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of contributor insights */
export const ContributorInsightsStatusUpdateContributorInsightsOutput = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  Failed: "FAILED",
} as const;
export type ContributorInsightsStatusUpdateContributorInsightsOutput =
  | (typeof ContributorInsightsStatusUpdateContributorInsightsOutput)[keyof typeof ContributorInsightsStatusUpdateContributorInsightsOutput]
  | (string & {});

export const contributorInsightsStatusUpdateContributorInsightsOutputSchema: EnumSchema<ContributorInsightsStatusUpdateContributorInsightsOutput> =
  s.enumOf<ContributorInsightsStatusUpdateContributorInsightsOutput>(
    ContributorInsightsStatusUpdateContributorInsightsOutput,
  );
