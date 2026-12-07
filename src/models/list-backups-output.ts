import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupSummarySchema, type BackupSummary } from "./backup-summary.js";

export type ListBackupsOutput = {
  /** List of BackupSummary objects. */
  backupSummaries?: BackupSummary[];
  /**
   * The ARN of the backup last evaluated when the current page of results was returned, inclusive
   * of the current page of results. This value may be specified as the ExclusiveStartBackupArn of a
   * new ListBackups operation in order to fetch the next page of results. If LastEvaluatedBackupArn
   * is empty, then the last page of results has been processed and there are no more results to be
   * retrieved. If LastEvaluatedBackupArn is not empty, this may or may not indicate that there is
   * more data to be returned. All results are guaranteed to have been returned if and only if no
   * value for LastEvaluatedBackupArn
   */
  lastEvaluatedBackupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBackupsOutputSchema: Schema<ListBackupsOutput> = s.object<ListBackupsOutput>(
  {
    backupSummaries: s.optional(s.array(s.lazy(() => backupSummarySchema))),
    lastEvaluatedBackupArn: s.optional(s.string()),
    _keysMap: {
      backupSummaries: "BackupSummaries",
      lastEvaluatedBackupArn: "LastEvaluatedBackupArn",
    },
  },
  { additionalProperties: s.json() },
);
