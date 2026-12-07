import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteParameterGroupRequest = {
  /** The name of the parameter group to delete. */
  parameterGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteParameterGroupRequestSchema: Schema<DeleteParameterGroupRequest> =
  s.object<DeleteParameterGroupRequest>(
    {
      parameterGroupName: s.string(),
      _keysMap: {
        parameterGroupName: "ParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
