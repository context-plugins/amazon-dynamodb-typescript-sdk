import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  backupTypeListBackupsInputSchema,
  type BackupTypeListBackupsInput,
} from "./backup-type-list-backups-input.js";

export type ListBackupsInput = {
  /**
   * Lists the backups from the table specified in TableName. You can also provide the Amazon
   * Resource Name (ARN) of the table in this parameter.
   */
  tableName?: string;
  /** Maximum number of backups to return at once. */
  limit?: number;
  /** Only backups created after this time are listed. TimeRangeLowerBound is inclusive. */
  timeRangeLowerBound?: Date;
  /** Only backups created before this time are listed. TimeRangeUpperBound is exclusive. */
  timeRangeUpperBound?: Date;
  /**
   * LastEvaluatedBackupArn is the Amazon Resource Name (ARN) of the backup last evaluated when the
   * current page of results was returned, inclusive of the current page of results. This value may
   * be specified as the ExclusiveStartBackupArn of a new ListBackups operation in order to fetch
   * the next page of results.
   */
  exclusiveStartBackupArn?: string;
  /**
   * The backups from the table specified by BackupType are listed. Where BackupType can be: USER -
   * On-demand backup created by you. (The default setting if no other backup types are specified.)
   * SYSTEM - On-demand backup automatically created by DynamoDB. ALL - All types of on-demand
   * backups (USER and SYSTEM).
   */
  backupType?: BackupTypeListBackupsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBackupsInputSchema: Schema<ListBackupsInput> = s.object<ListBackupsInput>(
  {
    tableName: s.optional(s.string()),
    limit: s.optional(s.int()),
    timeRangeLowerBound: s.optional(s.dateTime()),
    timeRangeUpperBound: s.optional(s.dateTime()),
    exclusiveStartBackupArn: s.optional(s.string()),
    backupType: s.optional(s.lazy(() => backupTypeListBackupsInputSchema)),
    _keysMap: {
      tableName: "TableName",
      limit: "Limit",
      timeRangeLowerBound: "TimeRangeLowerBound",
      timeRangeUpperBound: "TimeRangeUpperBound",
      exclusiveStartBackupArn: "ExclusiveStartBackupArn",
      backupType: "BackupType",
    },
  },
  { additionalProperties: s.json() },
);
