import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";

export type ReplicaGlobalSecondaryIndexSettingsUpdate = {
  /**
   * The name of the global secondary index. The name must be unique among all other indexes on this
   * table.
   */
  indexName: string;
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException.
   */
  provisionedReadCapacityUnits?: number;
  provisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexSettingsUpdateSchema: Schema<ReplicaGlobalSecondaryIndexSettingsUpdate> =
  s.object<ReplicaGlobalSecondaryIndexSettingsUpdate>(
    {
      indexName: s.string(),
      provisionedReadCapacityUnits: s.optional(s.int()),
      provisionedReadCapacityAutoScalingSettingsUpdate: s.optional(
        s.lazy(() => autoScalingSettingsUpdateSchema),
      ),
      _keysMap: {
        indexName: "IndexName",
        provisionedReadCapacityUnits: "ProvisionedReadCapacityUnits",
        provisionedReadCapacityAutoScalingSettingsUpdate: "ProvisionedReadCapacityAutoScalingSettingsUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
