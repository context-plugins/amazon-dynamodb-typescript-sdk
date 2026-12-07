import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Backup can be in one of the following states: CREATING, ACTIVE, DELETED. */
export const BackupStatus = {
  Creating: "CREATING",
  Deleted: "DELETED",
  Available: "AVAILABLE",
} as const;
export type BackupStatus = (typeof BackupStatus)[keyof typeof BackupStatus] | (string & {});

export const backupStatusSchema: EnumSchema<BackupStatus> = s.enumOf<BackupStatus>(BackupStatus);
