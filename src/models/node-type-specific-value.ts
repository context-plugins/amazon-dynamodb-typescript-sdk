import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeTypeSpecificValue = {
  /** A node type to which the parameter value applies. */
  nodeType?: string;
  /** The parameter value for this node type. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeTypeSpecificValueSchema: Schema<NodeTypeSpecificValue> = s.object<NodeTypeSpecificValue>(
  {
    nodeType: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      nodeType: "NodeType",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
