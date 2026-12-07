import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterNameValueSchema, type ParameterNameValue } from "./parameter-name-value.js";

export type UpdateParameterGroupRequest = {
  /** The name of the parameter group. */
  parameterGroupName: string;
  /**
   * An array of name-value pairs for the parameters in the group. Each element in the array
   * represents a single parameter. record-ttl-millis and query-ttl-millis are the only supported
   * parameter names. For more details, see Configuring TTL Settings.
   */
  parameterNameValues: ParameterNameValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateParameterGroupRequestSchema: Schema<UpdateParameterGroupRequest> =
  s.object<UpdateParameterGroupRequest>(
    {
      parameterGroupName: s.string(),
      parameterNameValues: s.array(s.lazy(() => parameterNameValueSchema)),
      _keysMap: {
        parameterGroupName: "ParameterGroupName",
        parameterNameValues: "ParameterNameValues",
      },
    },
    { additionalProperties: s.json() },
  );
