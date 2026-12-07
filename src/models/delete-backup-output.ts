import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupDescriptionSchema, type BackupDescription } from "./backup-description.js";

export type DeleteBackupOutput = {
  backupDescription?: BackupDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBackupOutputSchema: Schema<DeleteBackupOutput> = s.object<DeleteBackupOutput>(
  {
    backupDescription: s.optional(s.lazy(() => backupDescriptionSchema)),
    _keysMap: {
      backupDescription: "BackupDescription",
    },
  },
  { additionalProperties: s.json() },
);
