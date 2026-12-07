import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbParameterGroupApi = {
  AmazonDaxv3CreateParameterGroup: "AmazonDAXV3.CreateParameterGroup",
} as const;
export type XAmzTargetAmazonDynamoDbParameterGroupApi =
  | (typeof XAmzTargetAmazonDynamoDbParameterGroupApi)[keyof typeof XAmzTargetAmazonDynamoDbParameterGroupApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbParameterGroupApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbParameterGroupApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbParameterGroupApi>(XAmzTargetAmazonDynamoDbParameterGroupApi);
