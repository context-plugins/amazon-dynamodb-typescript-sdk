import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbTtlApi = {
  DynamoDb20120810DescribeTimeToLive: "DynamoDB_20120810.DescribeTimeToLive",
} as const;
export type XAmzTargetAmazonDynamoDbTtlApi =
  | (typeof XAmzTargetAmazonDynamoDbTtlApi)[keyof typeof XAmzTargetAmazonDynamoDbTtlApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbTtlApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbTtlApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbTtlApi>(XAmzTargetAmazonDynamoDbTtlApi);
