import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsDescriptionSchema,
  type AutoScalingSettingsDescription,
} from "./auto-scaling-settings-description.js";
import {
  indexStatusReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
  type IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription,
} from "./index-status-replica-global-secondary-index-auto-scaling-description.js";

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = {
  /** The name of the global secondary index. */
  indexName?: string;
  /**
   * The current state of the replica global secondary index: CREATING - The index is being created.
   * UPDATING - The table/index configuration is being updated. The table/index remains available
   * for data operations when UPDATING DELETING - The index is being deleted. ACTIVE - The index is
   * ready for use.
   */
  indexStatus?: IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription;
  provisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  provisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexAutoScalingDescriptionSchema: Schema<ReplicaGlobalSecondaryIndexAutoScalingDescription> =
  s.object<ReplicaGlobalSecondaryIndexAutoScalingDescription>(
    {
      indexName: s.optional(s.string()),
      indexStatus: s.optional(
        s.lazy(() => indexStatusReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema),
      ),
      provisionedReadCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      provisionedWriteCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      _keysMap: {
        indexName: "IndexName",
        indexStatus: "IndexStatus",
        provisionedReadCapacityAutoScalingSettings: "ProvisionedReadCapacityAutoScalingSettings",
        provisionedWriteCapacityAutoScalingSettings: "ProvisionedWriteCapacityAutoScalingSettings",
      },
    },
    { additionalProperties: s.json() },
  );
