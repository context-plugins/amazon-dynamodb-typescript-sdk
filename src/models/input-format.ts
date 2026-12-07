import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the input objects. DYNAMODB_JSON uses JSON Lines, with one JSON record per line.
 * ION uses a sequence of Ion structs.
 */
export const InputFormat = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
} as const;
export type InputFormat = (typeof InputFormat)[keyof typeof InputFormat] | (string & {});

export const inputFormatSchema: EnumSchema<InputFormat> = s.enumOf<InputFormat>(InputFormat);
