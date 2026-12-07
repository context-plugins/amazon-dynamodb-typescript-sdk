import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchWriteItem = {
  DynamoDb20120810BatchWriteItem: "DynamoDB_20120810.BatchWriteItem",
} as const;
export type XAmzTargetBatchWriteItem =
  | (typeof XAmzTargetBatchWriteItem)[keyof typeof XAmzTargetBatchWriteItem]
  | (string & {});

export const xAmzTargetBatchWriteItemSchema: EnumSchema<XAmzTargetBatchWriteItem> =
  s.enumOf<XAmzTargetBatchWriteItem>(XAmzTargetBatchWriteItem);
