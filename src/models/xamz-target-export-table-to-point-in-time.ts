import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportTableToPointInTime = {
  DynamoDb20120810ExportTableToPointInTime: "DynamoDB_20120810.ExportTableToPointInTime",
} as const;
export type XAmzTargetExportTableToPointInTime =
  | (typeof XAmzTargetExportTableToPointInTime)[keyof typeof XAmzTargetExportTableToPointInTime]
  | (string & {});

export const xAmzTargetExportTableToPointInTimeSchema: EnumSchema<XAmzTargetExportTableToPointInTime> =
  s.enumOf<XAmzTargetExportTableToPointInTime>(XAmzTargetExportTableToPointInTime);
