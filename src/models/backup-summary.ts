import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupStatusSchema, type BackupStatus } from "./backup-status.js";
import { backupTypeSchema, type BackupType } from "./backup-type.js";

export type BackupSummary = {
  /** Name of the table. */
  tableName?: string;
  /** Unique identifier for the table. */
  tableId?: string;
  /** ARN associated with the table. */
  tableArn?: string;
  /** ARN associated with the backup. */
  backupArn?: string;
  /** Name of the specified backup. */
  backupName?: string;
  /** Time at which the backup was created. */
  backupCreationDateTime?: Date;
  /**
   * Time at which the automatic on-demand backup created by DynamoDB will expire. This SYSTEM
   * on-demand backup expires automatically 35 days after its creation.
   */
  backupExpiryDateTime?: Date;
  /** Backup can be in one of the following states: CREATING, ACTIVE, DELETED. */
  backupStatus?: BackupStatus;
  /**
   * BackupType: USER - You create and manage these using the on-demand backup feature. SYSTEM - If
   * you delete a table with point-in-time recovery enabled, a SYSTEM backup is automatically
   * created and is retained for 35 days (at no additional cost). System backups allow you to
   * restore the deleted table to the state it was in just before the point of deletion. AWS_BACKUP
   * - On-demand backup created by you from Backup service.
   */
  backupType?: BackupType;
  /** Size of the backup in bytes. */
  backupSizeBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupSummarySchema: Schema<BackupSummary> = s.object<BackupSummary>(
  {
    tableName: s.optional(s.string()),
    tableId: s.optional(s.string()),
    tableArn: s.optional(s.string()),
    backupArn: s.optional(s.string()),
    backupName: s.optional(s.string()),
    backupCreationDateTime: s.optional(s.dateTime()),
    backupExpiryDateTime: s.optional(s.dateTime()),
    backupStatus: s.optional(s.lazy(() => backupStatusSchema)),
    backupType: s.optional(s.lazy(() => backupTypeSchema)),
    backupSizeBytes: s.optional(s.int()),
    _keysMap: {
      tableName: "TableName",
      tableId: "TableId",
      tableArn: "TableArn",
      backupArn: "BackupArn",
      backupName: "BackupName",
      backupCreationDateTime: "BackupCreationDateTime",
      backupExpiryDateTime: "BackupExpiryDateTime",
      backupStatus: "BackupStatus",
      backupType: "BackupType",
      backupSizeBytes: "BackupSizeBytes",
    },
  },
  { additionalProperties: s.json() },
);
