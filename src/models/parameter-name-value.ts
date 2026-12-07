import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterNameValue = {
  /** The name of the parameter. */
  parameterName?: string;
  /** The value of the parameter. */
  parameterValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterNameValueSchema: Schema<ParameterNameValue> = s.object<ParameterNameValue>(
  {
    parameterName: s.optional(s.string()),
    parameterValue: s.optional(s.string()),
    _keysMap: {
      parameterName: "ParameterName",
      parameterValue: "ParameterValue",
    },
  },
  { additionalProperties: s.json() },
);
