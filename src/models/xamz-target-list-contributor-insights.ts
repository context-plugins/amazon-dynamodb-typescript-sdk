import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContributorInsights = {
  DynamoDb20120810ListContributorInsights: "DynamoDB_20120810.ListContributorInsights",
} as const;
export type XAmzTargetListContributorInsights =
  | (typeof XAmzTargetListContributorInsights)[keyof typeof XAmzTargetListContributorInsights]
  | (string & {});

export const xAmzTargetListContributorInsightsSchema: EnumSchema<XAmzTargetListContributorInsights> =
  s.enumOf<XAmzTargetListContributorInsights>(XAmzTargetListContributorInsights);
