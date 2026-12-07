import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbBulkOperationApi = {
  DynamoDb20120810CancelBulkOperation: "DynamoDB_20120810.CancelBulkOperation",
} as const;
export type XAmzTargetAmazonDynamoDbBulkOperationApi =
  | (typeof XAmzTargetAmazonDynamoDbBulkOperationApi)[keyof typeof XAmzTargetAmazonDynamoDbBulkOperationApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbBulkOperationApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbBulkOperationApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbBulkOperationApi>(XAmzTargetAmazonDynamoDbBulkOperationApi);
