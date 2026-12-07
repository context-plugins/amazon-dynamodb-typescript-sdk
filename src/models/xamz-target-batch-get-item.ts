import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetItem = {
  DynamoDb20120810BatchGetItem: "DynamoDB_20120810.BatchGetItem",
} as const;
export type XAmzTargetBatchGetItem =
  | (typeof XAmzTargetBatchGetItem)[keyof typeof XAmzTargetBatchGetItem]
  | (string & {});

export const xAmzTargetBatchGetItemSchema: EnumSchema<XAmzTargetBatchGetItem> =
  s.enumOf<XAmzTargetBatchGetItem>(XAmzTargetBatchGetItem);
