import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBackupInput = {
  /** The Amazon Resource Name (ARN) associated with the backup. */
  backupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBackupInputSchema: Schema<DescribeBackupInput> = s.object<DescribeBackupInput>(
  {
    backupArn: s.string(),
    _keysMap: {
      backupArn: "BackupArn",
    },
  },
  { additionalProperties: s.json() },
);
