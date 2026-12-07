import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents the contributor insights action. */
export const ContributorInsightsAction = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type ContributorInsightsAction =
  | (typeof ContributorInsightsAction)[keyof typeof ContributorInsightsAction]
  | (string & {});

export const contributorInsightsActionSchema: EnumSchema<ContributorInsightsAction> =
  s.enumOf<ContributorInsightsAction>(ContributorInsightsAction);
