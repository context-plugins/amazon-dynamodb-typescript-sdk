import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format for the exported data. Valid values for ExportFormat are DYNAMODB_JSON or ION. */
export const ExportFormatExportTableToPointInTimeInput = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
} as const;
export type ExportFormatExportTableToPointInTimeInput =
  | (typeof ExportFormatExportTableToPointInTimeInput)[keyof typeof ExportFormatExportTableToPointInTimeInput]
  | (string & {});

export const exportFormatExportTableToPointInTimeInputSchema: EnumSchema<ExportFormatExportTableToPointInTimeInput> =
  s.enumOf<ExportFormatExportTableToPointInTimeInput>(ExportFormatExportTableToPointInTimeInput);
