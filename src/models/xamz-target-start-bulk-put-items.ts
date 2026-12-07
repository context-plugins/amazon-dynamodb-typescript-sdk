import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartBulkPutItems = {
  DynamoDb20120810StartBulkPutItems: "DynamoDB_20120810.StartBulkPutItems",
} as const;
export type XAmzTargetStartBulkPutItems =
  | (typeof XAmzTargetStartBulkPutItems)[keyof typeof XAmzTargetStartBulkPutItems]
  | (string & {});

export const xAmzTargetStartBulkPutItemsSchema: EnumSchema<XAmzTargetStartBulkPutItems> =
  s.enumOf<XAmzTargetStartBulkPutItems>(XAmzTargetStartBulkPutItems);
