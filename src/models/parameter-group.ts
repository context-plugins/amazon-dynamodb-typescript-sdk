import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterGroup = {
  /** The name of the parameter group. */
  parameterGroupName?: string;
  /** A description of the parameter group. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterGroupSchema: Schema<ParameterGroup> = s.object<ParameterGroup>(
  {
    parameterGroupName: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      parameterGroupName: "ParameterGroupName",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
