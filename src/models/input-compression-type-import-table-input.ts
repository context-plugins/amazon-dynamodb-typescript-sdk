import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of compression to be used on the input coming from the imported table. */
export const InputCompressionTypeImportTableInput = {
  Gzip: "GZIP",
  Zstd: "ZSTD",
  None: "NONE",
} as const;
export type InputCompressionTypeImportTableInput =
  | (typeof InputCompressionTypeImportTableInput)[keyof typeof InputCompressionTypeImportTableInput]
  | (string & {});

export const inputCompressionTypeImportTableInputSchema: EnumSchema<InputCompressionTypeImportTableInput> =
  s.enumOf<InputCompressionTypeImportTableInput>(InputCompressionTypeImportTableInput);
