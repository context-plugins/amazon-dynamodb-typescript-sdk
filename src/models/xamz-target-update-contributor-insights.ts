import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContributorInsights = {
  DynamoDb20120810UpdateContributorInsights: "DynamoDB_20120810.UpdateContributorInsights",
} as const;
export type XAmzTargetUpdateContributorInsights =
  | (typeof XAmzTargetUpdateContributorInsights)[keyof typeof XAmzTargetUpdateContributorInsights]
  | (string & {});

export const xAmzTargetUpdateContributorInsightsSchema: EnumSchema<XAmzTargetUpdateContributorInsights> =
  s.enumOf<XAmzTargetUpdateContributorInsights>(XAmzTargetUpdateContributorInsights);
