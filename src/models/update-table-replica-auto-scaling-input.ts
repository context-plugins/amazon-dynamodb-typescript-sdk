import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";
import {
  globalSecondaryIndexAutoScalingUpdateSchema,
  type GlobalSecondaryIndexAutoScalingUpdate,
} from "./global-secondary-index-auto-scaling-update.js";
import {
  replicaAutoScalingUpdateSchema,
  type ReplicaAutoScalingUpdate,
} from "./replica-auto-scaling-update.js";

export type UpdateTableReplicaAutoScalingInput = {
  /**
   * Represents the auto scaling settings of the global secondary indexes of the replica to be
   * updated.
   */
  globalSecondaryIndexUpdates?: GlobalSecondaryIndexAutoScalingUpdate[];
  /**
   * The name of the global table to be updated. You can also provide the Amazon Resource Name (ARN)
   * of the table in this parameter.
   */
  tableName: string;
  provisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  /** Represents the auto scaling settings of replicas of the table that will be modified. */
  replicaUpdates?: ReplicaAutoScalingUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTableReplicaAutoScalingInputSchema: Schema<UpdateTableReplicaAutoScalingInput> =
  s.object<UpdateTableReplicaAutoScalingInput>(
    {
      globalSecondaryIndexUpdates: s.optional(
        s.array(s.lazy(() => globalSecondaryIndexAutoScalingUpdateSchema)),
      ),
      tableName: s.string(),
      provisionedWriteCapacityAutoScalingUpdate: s.optional(s.lazy(() => autoScalingSettingsUpdateSchema)),
      replicaUpdates: s.optional(s.array(s.lazy(() => replicaAutoScalingUpdateSchema))),
      _keysMap: {
        globalSecondaryIndexUpdates: "GlobalSecondaryIndexUpdates",
        tableName: "TableName",
        provisionedWriteCapacityAutoScalingUpdate: "ProvisionedWriteCapacityAutoScalingUpdate",
        replicaUpdates: "ReplicaUpdates",
      },
    },
    { additionalProperties: s.json() },
  );
