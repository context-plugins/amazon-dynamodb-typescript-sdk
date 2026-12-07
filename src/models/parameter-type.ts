import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether the parameter can be applied to any nodes, or only nodes of a particular type.
 */
export const ParameterType = {
  Default: "DEFAULT",
  NodeTypeSpecific: "NODE_TYPE_SPECIFIC",
} as const;
export type ParameterType = (typeof ParameterType)[keyof typeof ParameterType] | (string & {});

export const parameterTypeSchema: EnumSchema<ParameterType> = s.enumOf<ParameterType>(ParameterType);
