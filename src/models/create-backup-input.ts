import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBackupInput = {
  /**
   * The name of the table. You can also provide the Amazon Resource Name (ARN) of the table in this
   * parameter.
   */
  tableName: string;
  /** Specified name for the backup. */
  backupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBackupInputSchema: Schema<CreateBackupInput> = s.object<CreateBackupInput>(
  {
    tableName: s.string(),
    backupName: s.string(),
    _keysMap: {
      tableName: "TableName",
      backupName: "BackupName",
    },
  },
  { additionalProperties: s.json() },
);
