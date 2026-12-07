import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecreaseReplicationFactorRequest = {
  /** The name of the DAX cluster from which you want to remove nodes. */
  clusterName: string;
  /** The new number of nodes for the DAX cluster. */
  newReplicationFactor: number;
  /** The Availability Zone(s) from which to remove nodes. */
  availabilityZones?: string[];
  /** The unique identifiers of the nodes to be removed from the cluster. */
  nodeIdsToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decreaseReplicationFactorRequestSchema: Schema<DecreaseReplicationFactorRequest> =
  s.object<DecreaseReplicationFactorRequest>(
    {
      clusterName: s.string(),
      newReplicationFactor: s.int(),
      availabilityZones: s.optional(s.array(s.string())),
      nodeIdsToRemove: s.optional(s.array(s.string())),
      _keysMap: {
        clusterName: "ClusterName",
        newReplicationFactor: "NewReplicationFactor",
        availabilityZones: "AvailabilityZones",
        nodeIdsToRemove: "NodeIdsToRemove",
      },
    },
    { additionalProperties: s.json() },
  );
