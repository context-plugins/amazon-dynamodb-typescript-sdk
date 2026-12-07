import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBackup = {
  DynamoDb20120810DeleteBackup: "DynamoDB_20120810.DeleteBackup",
} as const;
export type XAmzTargetDeleteBackup =
  | (typeof XAmzTargetDeleteBackup)[keyof typeof XAmzTargetDeleteBackup]
  | (string & {});

export const xAmzTargetDeleteBackupSchema: EnumSchema<XAmzTargetDeleteBackup> =
  s.enumOf<XAmzTargetDeleteBackup>(XAmzTargetDeleteBackup);
