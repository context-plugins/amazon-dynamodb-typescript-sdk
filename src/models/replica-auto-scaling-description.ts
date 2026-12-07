import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsDescriptionSchema,
  type AutoScalingSettingsDescription,
} from "./auto-scaling-settings-description.js";
import {
  replicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
  type ReplicaGlobalSecondaryIndexAutoScalingDescription,
} from "./replica-global-secondary-index-auto-scaling-description.js";
import {
  replicaStatusReplicaAutoScalingDescriptionSchema,
  type ReplicaStatusReplicaAutoScalingDescription,
} from "./replica-status-replica-auto-scaling-description.js";

export type ReplicaAutoScalingDescription = {
  /** The Region where the replica exists. */
  regionName?: string;
  /** Replica-specific global secondary index auto scaling settings. */
  globalSecondaryIndexes?: ReplicaGlobalSecondaryIndexAutoScalingDescription[];
  replicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  replicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /**
   * The current state of the replica: CREATING - The replica is being created. UPDATING - The
   * replica is being updated. DELETING - The replica is being deleted. ACTIVE - The replica is
   * ready for use.
   */
  replicaStatus?: ReplicaStatusReplicaAutoScalingDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaAutoScalingDescriptionSchema: Schema<ReplicaAutoScalingDescription> =
  s.object<ReplicaAutoScalingDescription>(
    {
      regionName: s.optional(s.string()),
      globalSecondaryIndexes: s.optional(
        s.array(s.lazy(() => replicaGlobalSecondaryIndexAutoScalingDescriptionSchema)),
      ),
      replicaProvisionedReadCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      replicaProvisionedWriteCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      replicaStatus: s.optional(s.lazy(() => replicaStatusReplicaAutoScalingDescriptionSchema)),
      _keysMap: {
        regionName: "RegionName",
        globalSecondaryIndexes: "GlobalSecondaryIndexes",
        replicaProvisionedReadCapacityAutoScalingSettings:
          "ReplicaProvisionedReadCapacityAutoScalingSettings",
        replicaProvisionedWriteCapacityAutoScalingSettings:
          "ReplicaProvisionedWriteCapacityAutoScalingSettings",
        replicaStatus: "ReplicaStatus",
      },
    },
    { additionalProperties: s.json() },
  );
