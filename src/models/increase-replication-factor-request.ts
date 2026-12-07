import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncreaseReplicationFactorRequest = {
  /** The name of the DAX cluster that will receive additional nodes. */
  clusterName: string;
  /** The new number of nodes for the DAX cluster. */
  newReplicationFactor: number;
  /**
   * The Availability Zones (AZs) in which the cluster nodes will be created. All nodes belonging to
   * the cluster are placed in these Availability Zones. Use this parameter if you want to
   * distribute the nodes across multiple AZs.
   */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const increaseReplicationFactorRequestSchema: Schema<IncreaseReplicationFactorRequest> =
  s.object<IncreaseReplicationFactorRequest>(
    {
      clusterName: s.string(),
      newReplicationFactor: s.int(),
      availabilityZones: s.optional(s.array(s.string())),
      _keysMap: {
        clusterName: "ClusterName",
        newReplicationFactor: "NewReplicationFactor",
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
