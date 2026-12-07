import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGlobalTable = {
  DynamoDb20120810UpdateGlobalTable: "DynamoDB_20120810.UpdateGlobalTable",
} as const;
export type XAmzTargetUpdateGlobalTable =
  | (typeof XAmzTargetUpdateGlobalTable)[keyof typeof XAmzTargetUpdateGlobalTable]
  | (string & {});

export const xAmzTargetUpdateGlobalTableSchema: EnumSchema<XAmzTargetUpdateGlobalTable> =
  s.enumOf<XAmzTargetUpdateGlobalTable>(XAmzTargetUpdateGlobalTable);
