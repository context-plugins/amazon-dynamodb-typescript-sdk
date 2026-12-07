import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTransactWriteItems = {
  DynamoDb20120810TransactWriteItems: "DynamoDB_20120810.TransactWriteItems",
} as const;
export type XAmzTargetTransactWriteItems =
  | (typeof XAmzTargetTransactWriteItems)[keyof typeof XAmzTargetTransactWriteItems]
  | (string & {});

export const xAmzTargetTransactWriteItemsSchema: EnumSchema<XAmzTargetTransactWriteItems> =
  s.enumOf<XAmzTargetTransactWriteItems>(XAmzTargetTransactWriteItems);
