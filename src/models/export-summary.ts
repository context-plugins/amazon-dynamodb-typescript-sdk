import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportStatusSchema, type ExportStatus } from "./export-status.js";
import { exportTypeSchema, type ExportType } from "./export-type.js";

export type ExportSummary = {
  /** The Amazon Resource Name (ARN) of the export. */
  exportArn?: string;
  /** Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED. */
  exportStatus?: ExportStatus;
  /** The type of export that was performed. Valid values are FULL_EXPORT or INCREMENTAL_EXPORT. */
  exportType?: ExportType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSummarySchema: Schema<ExportSummary> = s.object<ExportSummary>(
  {
    exportArn: s.optional(s.string()),
    exportStatus: s.optional(s.lazy(() => exportStatusSchema)),
    exportType: s.optional(s.lazy(() => exportTypeSchema)),
    _keysMap: {
      exportArn: "ExportArn",
      exportStatus: "ExportStatus",
      exportType: "ExportType",
    },
  },
  { additionalProperties: s.json() },
);
