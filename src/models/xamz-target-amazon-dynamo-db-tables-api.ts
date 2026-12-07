import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbTablesApi = {
  DynamoDb20120810CreateTable: "DynamoDB_20120810.CreateTable",
} as const;
export type XAmzTargetAmazonDynamoDbTablesApi =
  | (typeof XAmzTargetAmazonDynamoDbTablesApi)[keyof typeof XAmzTargetAmazonDynamoDbTablesApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbTablesApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbTablesApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbTablesApi>(XAmzTargetAmazonDynamoDbTablesApi);
