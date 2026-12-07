import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";
import {
  replicaGlobalSecondaryIndexAutoScalingUpdateSchema,
  type ReplicaGlobalSecondaryIndexAutoScalingUpdate,
} from "./replica-global-secondary-index-auto-scaling-update.js";

export type ReplicaAutoScalingUpdate = {
  /** The Region where the replica exists. */
  regionName: string;
  /** Represents the auto scaling settings of global secondary indexes that will be modified. */
  replicaGlobalSecondaryIndexUpdates?: ReplicaGlobalSecondaryIndexAutoScalingUpdate[];
  replicaProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaAutoScalingUpdateSchema: Schema<ReplicaAutoScalingUpdate> =
  s.object<ReplicaAutoScalingUpdate>(
    {
      regionName: s.string(),
      replicaGlobalSecondaryIndexUpdates: s.optional(
        s.array(s.lazy(() => replicaGlobalSecondaryIndexAutoScalingUpdateSchema)),
      ),
      replicaProvisionedReadCapacityAutoScalingUpdate: s.optional(
        s.lazy(() => autoScalingSettingsUpdateSchema),
      ),
      _keysMap: {
        regionName: "RegionName",
        replicaGlobalSecondaryIndexUpdates: "ReplicaGlobalSecondaryIndexUpdates",
        replicaProvisionedReadCapacityAutoScalingUpdate: "ReplicaProvisionedReadCapacityAutoScalingUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
