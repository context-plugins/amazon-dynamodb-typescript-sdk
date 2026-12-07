import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the source data. Valid values for ImportFormat are CSV, DYNAMODB_JSON or ION. */
export const InputFormatImportTableInput = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
  Csv: "CSV",
} as const;
export type InputFormatImportTableInput =
  | (typeof InputFormatImportTableInput)[keyof typeof InputFormatImportTableInput]
  | (string & {});

export const inputFormatImportTableInputSchema: EnumSchema<InputFormatImportTableInput> =
  s.enumOf<InputFormatImportTableInput>(InputFormatImportTableInput);
