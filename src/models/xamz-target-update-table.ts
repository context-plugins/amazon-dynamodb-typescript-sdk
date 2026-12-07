import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTable = {
  DynamoDb20120810UpdateTable: "DynamoDB_20120810.UpdateTable",
} as const;
export type XAmzTargetUpdateTable =
  | (typeof XAmzTargetUpdateTable)[keyof typeof XAmzTargetUpdateTable]
  | (string & {});

export const xAmzTargetUpdateTableSchema: EnumSchema<XAmzTargetUpdateTable> =
  s.enumOf<XAmzTargetUpdateTable>(XAmzTargetUpdateTable);
