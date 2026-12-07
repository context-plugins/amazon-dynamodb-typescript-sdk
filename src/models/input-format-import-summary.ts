import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the source data. Valid values are CSV, DYNAMODB_JSON or ION. */
export const InputFormatImportSummary = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
  Csv: "CSV",
} as const;
export type InputFormatImportSummary =
  | (typeof InputFormatImportSummary)[keyof typeof InputFormatImportSummary]
  | (string & {});

export const inputFormatImportSummarySchema: EnumSchema<InputFormatImportSummary> =
  s.enumOf<InputFormatImportSummary>(InputFormatImportSummary);
