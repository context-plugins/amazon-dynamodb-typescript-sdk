import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbTagsApi = {
  AmazonDaxv3ListTags: "AmazonDAXV3.ListTags",
} as const;
export type XAmzTargetAmazonDynamoDbTagsApi =
  | (typeof XAmzTargetAmazonDynamoDbTagsApi)[keyof typeof XAmzTargetAmazonDynamoDbTagsApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbTagsApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbTagsApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbTagsApi>(XAmzTargetAmazonDynamoDbTagsApi);
