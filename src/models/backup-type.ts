import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * BackupType: USER - You create and manage these using the on-demand backup feature. SYSTEM - If
 * you delete a table with point-in-time recovery enabled, a SYSTEM backup is automatically created
 * and is retained for 35 days (at no additional cost). System backups allow you to restore the
 * deleted table to the state it was in just before the point of deletion. AWS_BACKUP - On-demand
 * backup created by you from Backup service.
 */
export const BackupType = {
  User: "USER",
  System: "SYSTEM",
  AwsBackup: "AWS_BACKUP",
} as const;
export type BackupType = (typeof BackupType)[keyof typeof BackupType] | (string & {});

export const backupTypeSchema: EnumSchema<BackupType> = s.enumOf<BackupType>(BackupType);
