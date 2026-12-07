import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbResourcePoliciesApi = {
  DynamoDb20120810DeleteResourcePolicy: "DynamoDB_20120810.DeleteResourcePolicy",
} as const;
export type XAmzTargetAmazonDynamoDbResourcePoliciesApi =
  | (typeof XAmzTargetAmazonDynamoDbResourcePoliciesApi)[keyof typeof XAmzTargetAmazonDynamoDbResourcePoliciesApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbResourcePoliciesApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbResourcePoliciesApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbResourcePoliciesApi>(XAmzTargetAmazonDynamoDbResourcePoliciesApi);
