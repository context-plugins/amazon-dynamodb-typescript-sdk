import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbContributorInsightsApi = {
  DynamoDb20120810DescribeContributorInsights: "DynamoDB_20120810.DescribeContributorInsights",
} as const;
export type XAmzTargetAmazonDynamoDbContributorInsightsApi =
  | (typeof XAmzTargetAmazonDynamoDbContributorInsightsApi)[keyof typeof XAmzTargetAmazonDynamoDbContributorInsightsApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbContributorInsightsApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbContributorInsightsApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbContributorInsightsApi>(XAmzTargetAmazonDynamoDbContributorInsightsApi);
