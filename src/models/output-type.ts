import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutputType = {
  Error: "ERROR",
  ConditionCheckFailure: "CONDITION_CHECK_FAILURE",
} as const;
export type OutputType = (typeof OutputType)[keyof typeof OutputType] | (string & {});

export const outputTypeSchema: EnumSchema<OutputType> = s.enumOf<OutputType>(OutputType);
