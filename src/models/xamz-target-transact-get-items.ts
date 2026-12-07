import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTransactGetItems = {
  DynamoDb20120810TransactGetItems: "DynamoDB_20120810.TransactGetItems",
} as const;
export type XAmzTargetTransactGetItems =
  | (typeof XAmzTargetTransactGetItems)[keyof typeof XAmzTargetTransactGetItems]
  | (string & {});

export const xAmzTargetTransactGetItemsSchema: EnumSchema<XAmzTargetTransactGetItems> =
  s.enumOf<XAmzTargetTransactGetItems>(XAmzTargetTransactGetItems);
