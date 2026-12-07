import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the current status for contributor insights for the given table and index, if
 * applicable.
 */
export const ContributorInsightsStatus = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  Failed: "FAILED",
} as const;
export type ContributorInsightsStatus =
  | (typeof ContributorInsightsStatus)[keyof typeof ContributorInsightsStatus]
  | (string & {});

export const contributorInsightsStatusSchema: EnumSchema<ContributorInsightsStatus> =
  s.enumOf<ContributorInsightsStatus>(ContributorInsightsStatus);
