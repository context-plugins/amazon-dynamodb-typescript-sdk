import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterGroupSchema, type ParameterGroup } from "./parameter-group.js";

export type CreateParameterGroupResponse = {
  parameterGroup?: ParameterGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParameterGroupResponseSchema: Schema<CreateParameterGroupResponse> =
  s.object<CreateParameterGroupResponse>(
    {
      parameterGroup: s.optional(s.lazy(() => parameterGroupSchema)),
      _keysMap: {
        parameterGroup: "ParameterGroup",
      },
    },
    { additionalProperties: s.json() },
  );
