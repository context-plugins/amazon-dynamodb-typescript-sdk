import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of export that was performed. Valid values are FULL_EXPORT or INCREMENTAL_EXPORT. */
export const ExportType = {
  FullExport: "FULL_EXPORT",
  IncrementalExport: "INCREMENTAL_EXPORT",
} as const;
export type ExportType = (typeof ExportType)[keyof typeof ExportType] | (string & {});

export const exportTypeSchema: EnumSchema<ExportType> = s.enumOf<ExportType>(ExportType);
