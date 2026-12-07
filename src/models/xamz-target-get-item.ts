import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetItem = {
  DynamoDb20120810GetItem: "DynamoDB_20120810.GetItem",
} as const;
export type XAmzTargetGetItem = (typeof XAmzTargetGetItem)[keyof typeof XAmzTargetGetItem] | (string & {});

export const xAmzTargetGetItemSchema: EnumSchema<XAmzTargetGetItem> =
  s.enumOf<XAmzTargetGetItem>(XAmzTargetGetItem);
