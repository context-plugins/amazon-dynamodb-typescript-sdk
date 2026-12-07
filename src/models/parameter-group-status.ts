import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterGroupStatus = {
  /** The name of the parameter group. */
  parameterGroupName?: string;
  /** The status of parameter updates. */
  parameterApplyStatus?: string;
  /** The node IDs of one or more nodes to be rebooted. */
  nodeIdsToReboot?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterGroupStatusSchema: Schema<ParameterGroupStatus> = s.object<ParameterGroupStatus>(
  {
    parameterGroupName: s.optional(s.string()),
    parameterApplyStatus: s.optional(s.string()),
    nodeIdsToReboot: s.optional(s.array(s.string())),
    _keysMap: {
      parameterGroupName: "ParameterGroupName",
      parameterApplyStatus: "ParameterApplyStatus",
      nodeIdsToReboot: "NodeIdsToReboot",
    },
  },
  { additionalProperties: s.json() },
);
