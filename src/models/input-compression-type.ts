import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compression type of the input objects. Valid values are GZIP, ZSTD, and NONE. If you don't
 * specify a value, DynamoDB uses NONE.
 */
export const InputCompressionType = {
  Gzip: "GZIP",
  Zstd: "ZSTD",
  None: "NONE",
} as const;
export type InputCompressionType =
  | (typeof InputCompressionType)[keyof typeof InputCompressionType]
  | (string & {});

export const inputCompressionTypeSchema: EnumSchema<InputCompressionType> =
  s.enumOf<InputCompressionType>(InputCompressionType);
