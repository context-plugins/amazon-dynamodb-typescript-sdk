import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The backups from the table specified by BackupType are listed. Where BackupType can be: USER -
 * On-demand backup created by you. (The default setting if no other backup types are specified.)
 * SYSTEM - On-demand backup automatically created by DynamoDB. ALL - All types of on-demand backups
 * (USER and SYSTEM).
 */
export const BackupTypeListBackupsInput = {
  User: "USER",
  System: "SYSTEM",
  AwsBackup: "AWS_BACKUP",
  All: "ALL",
} as const;
export type BackupTypeListBackupsInput =
  | (typeof BackupTypeListBackupsInput)[keyof typeof BackupTypeListBackupsInput]
  | (string & {});

export const backupTypeListBackupsInputSchema: EnumSchema<BackupTypeListBackupsInput> =
  s.enumOf<BackupTypeListBackupsInput>(BackupTypeListBackupsInput);
