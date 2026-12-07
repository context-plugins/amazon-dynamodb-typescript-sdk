import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupStatusSchema, type BackupStatus } from "./backup-status.js";
import { backupTypeSchema, type BackupType } from "./backup-type.js";

export type BackupDetails = {
  /** ARN associated with the backup. */
  backupArn: string;
  /** Name of the requested backup. */
  backupName: string;
  /**
   * Size of the backup in bytes. DynamoDB updates this value approximately every six hours. Recent
   * changes might not be reflected in this value.
   */
  backupSizeBytes?: number;
  /** Backup can be in one of the following states: CREATING, ACTIVE, DELETED. */
  backupStatus: BackupStatus;
  /**
   * BackupType: USER - You create and manage these using the on-demand backup feature. SYSTEM - If
   * you delete a table with point-in-time recovery enabled, a SYSTEM backup is automatically
   * created and is retained for 35 days (at no additional cost). System backups allow you to
   * restore the deleted table to the state it was in just before the point of deletion. AWS_BACKUP
   * - On-demand backup created by you from Backup service.
   */
  backupType: BackupType;
  /** Time at which the backup was created. This is the request time of the backup. */
  backupCreationDateTime: Date;
  /**
   * Time at which the automatic on-demand backup created by DynamoDB will expire. This SYSTEM
   * on-demand backup expires automatically 35 days after its creation.
   */
  backupExpiryDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupDetailsSchema: Schema<BackupDetails> = s.object<BackupDetails>(
  {
    backupArn: s.string(),
    backupName: s.string(),
    backupSizeBytes: s.optional(s.int()),
    backupStatus: backupStatusSchema,
    backupType: backupTypeSchema,
    backupCreationDateTime: s.dateTime(),
    backupExpiryDateTime: s.optional(s.dateTime()),
    _keysMap: {
      backupArn: "BackupArn",
      backupName: "BackupName",
      backupSizeBytes: "BackupSizeBytes",
      backupStatus: "BackupStatus",
      backupType: "BackupType",
      backupCreationDateTime: "BackupCreationDateTime",
      backupExpiryDateTime: "BackupExpiryDateTime",
    },
  },
  { additionalProperties: s.json() },
);
