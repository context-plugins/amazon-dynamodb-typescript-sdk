import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBackupInput = {
  /** The ARN associated with the backup. */
  backupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBackupInputSchema: Schema<DeleteBackupInput> = s.object<DeleteBackupInput>(
  {
    backupArn: s.string(),
    _keysMap: {
      backupArn: "BackupArn",
    },
  },
  { additionalProperties: s.json() },
);
