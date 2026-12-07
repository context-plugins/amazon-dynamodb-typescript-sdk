import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateItem = {
  DynamoDb20120810UpdateItem: "DynamoDB_20120810.UpdateItem",
} as const;
export type XAmzTargetUpdateItem =
  | (typeof XAmzTargetUpdateItem)[keyof typeof XAmzTargetUpdateItem]
  | (string & {});

export const xAmzTargetUpdateItemSchema: EnumSchema<XAmzTargetUpdateItem> =
  s.enumOf<XAmzTargetUpdateItem>(XAmzTargetUpdateItem);
