import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteItem = {
  DynamoDb20120810DeleteItem: "DynamoDB_20120810.DeleteItem",
} as const;
export type XAmzTargetDeleteItem =
  | (typeof XAmzTargetDeleteItem)[keyof typeof XAmzTargetDeleteItem]
  | (string & {});

export const xAmzTargetDeleteItemSchema: EnumSchema<XAmzTargetDeleteItem> =
  s.enumOf<XAmzTargetDeleteItem>(XAmzTargetDeleteItem);
