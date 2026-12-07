import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateParameterGroupRequest = {
  /** The name of the parameter group to apply to all of the clusters in this replication group. */
  parameterGroupName: string;
  /** A description of the parameter group. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParameterGroupRequestSchema: Schema<CreateParameterGroupRequest> =
  s.object<CreateParameterGroupRequest>(
    {
      parameterGroupName: s.string(),
      description: s.optional(s.string()),
      _keysMap: {
        parameterGroupName: "ParameterGroupName",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
