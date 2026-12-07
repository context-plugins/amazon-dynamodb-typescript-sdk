import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbBatchApi = {
  DynamoDb20120810BatchExecuteStatement: "DynamoDB_20120810.BatchExecuteStatement",
} as const;
export type XAmzTargetAmazonDynamoDbBatchApi =
  | (typeof XAmzTargetAmazonDynamoDbBatchApi)[keyof typeof XAmzTargetAmazonDynamoDbBatchApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbBatchApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbBatchApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbBatchApi>(XAmzTargetAmazonDynamoDbBatchApi);
