import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreTableToPointInTime = {
  DynamoDb20120810RestoreTableToPointInTime: "DynamoDB_20120810.RestoreTableToPointInTime",
} as const;
export type XAmzTargetRestoreTableToPointInTime =
  | (typeof XAmzTargetRestoreTableToPointInTime)[keyof typeof XAmzTargetRestoreTableToPointInTime]
  | (string & {});

export const xAmzTargetRestoreTableToPointInTimeSchema: EnumSchema<XAmzTargetRestoreTableToPointInTime> =
  s.enumOf<XAmzTargetRestoreTableToPointInTime>(XAmzTargetRestoreTableToPointInTime);
