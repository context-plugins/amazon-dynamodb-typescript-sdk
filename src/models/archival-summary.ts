import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArchivalSummary = {
  /** The date and time when table archival was initiated by DynamoDB, in UNIX epoch time format. */
  archivalDateTime?: Date;
  /**
   * The reason DynamoDB archived the table. Currently, the only possible value is:
   * INACCESSIBLE_ENCRYPTION_CREDENTIALS - The table was archived due to the table's KMS key being
   * inaccessible for more than seven days. An On-Demand backup was created at the archival time.
   */
  archivalReason?: string;
  /**
   * The Amazon Resource Name (ARN) of the backup the table was archived to, when applicable in the
   * archival reason. If you wish to restore this backup to the same table name, you will need to
   * delete the original table.
   */
  archivalBackupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archivalSummarySchema: Schema<ArchivalSummary> = s.object<ArchivalSummary>(
  {
    archivalDateTime: s.optional(s.dateTime()),
    archivalReason: s.optional(s.string()),
    archivalBackupArn: s.optional(s.string()),
    _keysMap: {
      archivalDateTime: "ArchivalDateTime",
      archivalReason: "ArchivalReason",
      archivalBackupArn: "ArchivalBackupArn",
    },
  },
  { additionalProperties: s.json() },
);
