import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRecords = {
  DynamoDbStreams20120810GetRecords: "DynamoDBStreams_20120810.GetRecords",
} as const;
export type XAmzTargetGetRecords =
  | (typeof XAmzTargetGetRecords)[keyof typeof XAmzTargetGetRecords]
  | (string & {});

export const xAmzTargetGetRecordsSchema: EnumSchema<XAmzTargetGetRecords> =
  s.enumOf<XAmzTargetGetRecords>(XAmzTargetGetRecords);
