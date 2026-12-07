import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";
import {
  replicaGlobalSecondaryIndexSettingsUpdateSchema,
  type ReplicaGlobalSecondaryIndexSettingsUpdate,
} from "./replica-global-secondary-index-settings-update.js";
import { replicaTableClassSchema, type ReplicaTableClass } from "./replica-table-class.js";

export type ReplicaSettingsUpdate = {
  /** The Region of the replica to be added. */
  regionName: string;
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException. For more information, see Specifying Read and Write Requirements in the
   * Amazon DynamoDB Developer Guide.
   */
  replicaProvisionedReadCapacityUnits?: number;
  replicaProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  /**
   * Represents the settings of a global secondary index for a global table that will be modified.
   */
  replicaGlobalSecondaryIndexSettingsUpdate?: ReplicaGlobalSecondaryIndexSettingsUpdate[];
  /** Replica-specific table class. If not specified, uses the source table's table class. */
  replicaTableClass?: ReplicaTableClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSettingsUpdateSchema: Schema<ReplicaSettingsUpdate> = s.object<ReplicaSettingsUpdate>(
  {
    regionName: s.string(),
    replicaProvisionedReadCapacityUnits: s.optional(s.int()),
    replicaProvisionedReadCapacityAutoScalingSettingsUpdate: s.optional(
      s.lazy(() => autoScalingSettingsUpdateSchema),
    ),
    replicaGlobalSecondaryIndexSettingsUpdate: s.optional(
      s.array(s.lazy(() => replicaGlobalSecondaryIndexSettingsUpdateSchema)),
    ),
    replicaTableClass: s.optional(s.lazy(() => replicaTableClassSchema)),
    _keysMap: {
      regionName: "RegionName",
      replicaProvisionedReadCapacityUnits: "ReplicaProvisionedReadCapacityUnits",
      replicaProvisionedReadCapacityAutoScalingSettingsUpdate:
        "ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate",
      replicaGlobalSecondaryIndexSettingsUpdate: "ReplicaGlobalSecondaryIndexSettingsUpdate",
      replicaTableClass: "ReplicaTableClass",
    },
  },
  { additionalProperties: s.json() },
);
