import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupDetailsSchema, type BackupDetails } from "./backup-details.js";

export type CreateBackupOutput = {
  backupDetails?: BackupDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBackupOutputSchema: Schema<CreateBackupOutput> = s.object<CreateBackupOutput>(
  {
    backupDetails: s.optional(s.lazy(() => backupDetailsSchema)),
    _keysMap: {
      backupDetails: "BackupDetails",
    },
  },
  { additionalProperties: s.json() },
);
