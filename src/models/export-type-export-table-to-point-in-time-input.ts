import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choice of whether to execute as a full export or incremental export. Valid values are FULL_EXPORT
 * or INCREMENTAL_EXPORT. The default value is FULL_EXPORT. If INCREMENTAL_EXPORT is provided, the
 * IncrementalExportSpecification must also be used.
 */
export const ExportTypeExportTableToPointInTimeInput = {
  FullExport: "FULL_EXPORT",
  IncrementalExport: "INCREMENTAL_EXPORT",
} as const;
export type ExportTypeExportTableToPointInTimeInput =
  | (typeof ExportTypeExportTableToPointInTimeInput)[keyof typeof ExportTypeExportTableToPointInTimeInput]
  | (string & {});

export const exportTypeExportTableToPointInTimeInputSchema: EnumSchema<ExportTypeExportTableToPointInTimeInput> =
  s.enumOf<ExportTypeExportTableToPointInTimeInput>(ExportTypeExportTableToPointInTimeInput);
