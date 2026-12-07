import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupDetailsSchema, type BackupDetails } from "./backup-details.js";
import { sourceTableDetailsSchema, type SourceTableDetails } from "./source-table-details.js";
import {
  sourceTableFeatureDetailsSchema,
  type SourceTableFeatureDetails,
} from "./source-table-feature-details.js";

export type BackupDescription = {
  backupDetails?: BackupDetails;
  sourceTableDetails?: SourceTableDetails;
  sourceTableFeatureDetails?: SourceTableFeatureDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupDescriptionSchema: Schema<BackupDescription> = s.object<BackupDescription>(
  {
    backupDetails: s.optional(s.lazy(() => backupDetailsSchema)),
    sourceTableDetails: s.optional(s.lazy(() => sourceTableDetailsSchema)),
    sourceTableFeatureDetails: s.optional(s.lazy(() => sourceTableFeatureDetailsSchema)),
    _keysMap: {
      backupDetails: "BackupDetails",
      sourceTableDetails: "SourceTableDetails",
      sourceTableFeatureDetails: "SourceTableFeatureDetails",
    },
  },
  { additionalProperties: s.json() },
);
