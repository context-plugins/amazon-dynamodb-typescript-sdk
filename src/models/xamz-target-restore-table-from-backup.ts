import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreTableFromBackup = {
  DynamoDb20120810RestoreTableFromBackup: "DynamoDB_20120810.RestoreTableFromBackup",
} as const;
export type XAmzTargetRestoreTableFromBackup =
  | (typeof XAmzTargetRestoreTableFromBackup)[keyof typeof XAmzTargetRestoreTableFromBackup]
  | (string & {});

export const xAmzTargetRestoreTableFromBackupSchema: EnumSchema<XAmzTargetRestoreTableFromBackup> =
  s.enumOf<XAmzTargetRestoreTableFromBackup>(XAmzTargetRestoreTableFromBackup);
