import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbSubnetGroupApi = {
  AmazonDaxv3CreateSubnetGroup: "AmazonDAXV3.CreateSubnetGroup",
} as const;
export type XAmzTargetAmazonDynamoDbSubnetGroupApi =
  | (typeof XAmzTargetAmazonDynamoDbSubnetGroupApi)[keyof typeof XAmzTargetAmazonDynamoDbSubnetGroupApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbSubnetGroupApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbSubnetGroupApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbSubnetGroupApi>(XAmzTargetAmazonDynamoDbSubnetGroupApi);
