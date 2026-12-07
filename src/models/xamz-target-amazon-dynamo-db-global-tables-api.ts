import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbGlobalTablesApi = {
  DynamoDb20120810CreateGlobalTable: "DynamoDB_20120810.CreateGlobalTable",
} as const;
export type XAmzTargetAmazonDynamoDbGlobalTablesApi =
  | (typeof XAmzTargetAmazonDynamoDbGlobalTablesApi)[keyof typeof XAmzTargetAmazonDynamoDbGlobalTablesApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbGlobalTablesApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbGlobalTablesApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbGlobalTablesApi>(XAmzTargetAmazonDynamoDbGlobalTablesApi);
