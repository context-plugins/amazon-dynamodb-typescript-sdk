import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeTypeSchema, type ChangeType } from "./change-type.js";
import { isModifiableSchema, type IsModifiable } from "./is-modifiable.js";
import { nodeTypeSpecificValueSchema, type NodeTypeSpecificValue } from "./node-type-specific-value.js";
import { parameterTypeSchema, type ParameterType } from "./parameter-type.js";

export type Parameter = {
  /** The name of the parameter. */
  parameterName?: string;
  /**
   * Determines whether the parameter can be applied to any nodes, or only nodes of a particular
   * type.
   */
  parameterType?: ParameterType;
  /** The value for the parameter. */
  parameterValue?: string;
  /** A list of node types, and specific parameter values for each node. */
  nodeTypeSpecificValues?: NodeTypeSpecificValue[];
  /** A description of the parameter */
  description?: string;
  /** How the parameter is defined. For example, system denotes a system-defined parameter. */
  source?: string;
  /** The data type of the parameter. For example, integer: */
  dataType?: string;
  /** A range of values within which the parameter can be set. */
  allowedValues?: string;
  /** Whether the customer is allowed to modify the parameter. */
  isModifiable?: IsModifiable;
  /**
   * The conditions under which changes to this parameter can be applied. For example,
   * requires-reboot indicates that a new value for this parameter will only take effect if a node
   * is rebooted.
   */
  changeType?: ChangeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterSchema: Schema<Parameter> = s.object<Parameter>(
  {
    parameterName: s.optional(s.string()),
    parameterType: s.optional(s.lazy(() => parameterTypeSchema)),
    parameterValue: s.optional(s.string()),
    nodeTypeSpecificValues: s.optional(s.array(s.lazy(() => nodeTypeSpecificValueSchema))),
    description: s.optional(s.string()),
    source: s.optional(s.string()),
    dataType: s.optional(s.string()),
    allowedValues: s.optional(s.string()),
    isModifiable: s.optional(s.lazy(() => isModifiableSchema)),
    changeType: s.optional(s.lazy(() => changeTypeSchema)),
    _keysMap: {
      parameterName: "ParameterName",
      parameterType: "ParameterType",
      parameterValue: "ParameterValue",
      nodeTypeSpecificValues: "NodeTypeSpecificValues",
      description: "Description",
      source: "Source",
      dataType: "DataType",
      allowedValues: "AllowedValues",
      isModifiable: "IsModifiable",
      changeType: "ChangeType",
    },
  },
  { additionalProperties: s.json() },
);
