import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutItem = {
  DynamoDb20120810PutItem: "DynamoDB_20120810.PutItem",
} as const;
export type XAmzTargetPutItem = (typeof XAmzTargetPutItem)[keyof typeof XAmzTargetPutItem] | (string & {});

export const xAmzTargetPutItemSchema: EnumSchema<XAmzTargetPutItem> =
  s.enumOf<XAmzTargetPutItem>(XAmzTargetPutItem);
