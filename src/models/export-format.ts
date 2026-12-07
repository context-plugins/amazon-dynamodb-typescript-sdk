import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the exported data. Valid values for ExportFormat are DYNAMODB_JSON or ION. */
export const ExportFormat = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
} as const;
export type ExportFormat = (typeof ExportFormat)[keyof typeof ExportFormat] | (string & {});

export const exportFormatSchema: EnumSchema<ExportFormat> = s.enumOf<ExportFormat>(ExportFormat);
