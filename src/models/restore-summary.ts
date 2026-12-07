import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreSummary = {
  /** The Amazon Resource Name (ARN) of the backup from which the table was restored. */
  sourceBackupArn?: string;
  /** The ARN of the source table of the backup that is being restored. */
  sourceTableArn?: string;
  /** Point in time or source backup time. */
  restoreDateTime: Date;
  /** Indicates if a restore is in progress or not. */
  restoreInProgress: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreSummarySchema: Schema<RestoreSummary> = s.object<RestoreSummary>(
  {
    sourceBackupArn: s.optional(s.string()),
    sourceTableArn: s.optional(s.string()),
    restoreDateTime: s.dateTime(),
    restoreInProgress: s.boolean(),
    _keysMap: {
      sourceBackupArn: "SourceBackupArn",
      sourceTableArn: "SourceTableArn",
      restoreDateTime: "RestoreDateTime",
      restoreInProgress: "RestoreInProgress",
    },
  },
  { additionalProperties: s.json() },
);
