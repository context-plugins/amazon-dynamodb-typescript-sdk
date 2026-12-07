import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RebootNodeRequest = {
  /** The name of the DAX cluster containing the node to be rebooted. */
  clusterName: string;
  /** The system-assigned ID of the node to be rebooted. */
  nodeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootNodeRequestSchema: Schema<RebootNodeRequest> = s.object<RebootNodeRequest>(
  {
    clusterName: s.string(),
    nodeId: s.string(),
    _keysMap: {
      clusterName: "ClusterName",
      nodeId: "NodeId",
    },
  },
  { additionalProperties: s.json() },
);
