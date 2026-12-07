import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daxEndpointSchema, type DaxEndpoint } from "./dax-endpoint.js";

export type Node = {
  /** A system-generated identifier for the node. */
  nodeId?: string;
  endpoint?: DaxEndpoint;
  /** The date and time (in UNIX epoch format) when the node was launched. */
  nodeCreateTime?: Date;
  /** The Availability Zone (AZ) in which the node has been deployed. */
  availabilityZone?: string;
  /** The current status of the node. For example: available. */
  nodeStatus?: string;
  /** The status of the parameter group associated with this node. For example, in-sync. */
  parameterGroupStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeSchema: Schema<Node> = s.object<Node>(
  {
    nodeId: s.optional(s.string()),
    endpoint: s.optional(s.lazy(() => daxEndpointSchema)),
    nodeCreateTime: s.optional(s.dateTime()),
    availabilityZone: s.optional(s.string()),
    nodeStatus: s.optional(s.string()),
    parameterGroupStatus: s.optional(s.string()),
    _keysMap: {
      nodeId: "NodeId",
      endpoint: "Endpoint",
      nodeCreateTime: "NodeCreateTime",
      availabilityZone: "AvailabilityZone",
      nodeStatus: "NodeStatus",
      parameterGroupStatus: "ParameterGroupStatus",
    },
  },
  { additionalProperties: s.json() },
);
