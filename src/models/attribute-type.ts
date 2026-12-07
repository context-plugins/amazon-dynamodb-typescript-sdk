import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type for the attribute, where: S - the attribute is of type String N - the attribute is
 * of type Number B - the attribute is of type Binary
 */
export const AttributeType = {
  S: "S",
  N: "N",
  B: "B",
} as const;
export type AttributeType = (typeof AttributeType)[keyof typeof AttributeType] | (string & {});

export const attributeTypeSchema: EnumSchema<AttributeType> = s.enumOf<AttributeType>(AttributeType);
