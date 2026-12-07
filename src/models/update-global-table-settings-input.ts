import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";
import { globalTableBillingModeSchema, type GlobalTableBillingMode } from "./global-table-billing-mode.js";
import {
  globalTableGlobalSecondaryIndexSettingsUpdateSchema,
  type GlobalTableGlobalSecondaryIndexSettingsUpdate,
} from "./global-table-global-secondary-index-settings-update.js";
import { replicaSettingsUpdateSchema, type ReplicaSettingsUpdate } from "./replica-settings-update.js";

export type UpdateGlobalTableSettingsInput = {
  /** The name of the global table */
  globalTableName: string;
  /**
   * The billing mode of the global table. If GlobalTableBillingMode is not specified, the global
   * table defaults to PROVISIONED capacity billing mode. PROVISIONED - We recommend using
   * PROVISIONED for predictable workloads. PROVISIONED sets the billing mode to Provisioned
   * capacity mode. PAY_PER_REQUEST - We recommend using PAY_PER_REQUEST for unpredictable
   * workloads. PAY_PER_REQUEST sets the billing mode to On-demand capacity mode.
   */
  globalTableBillingMode?: GlobalTableBillingMode;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   */
  globalTableProvisionedWriteCapacityUnits?: number;
  globalTableProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  /**
   * Represents the settings of a global secondary index for a global table that will be modified.
   */
  globalTableGlobalSecondaryIndexSettingsUpdate?: GlobalTableGlobalSecondaryIndexSettingsUpdate[];
  /** Represents the settings for a global table in a Region that will be modified. */
  replicaSettingsUpdate?: ReplicaSettingsUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGlobalTableSettingsInputSchema: Schema<UpdateGlobalTableSettingsInput> =
  s.object<UpdateGlobalTableSettingsInput>(
    {
      globalTableName: s.string(),
      globalTableBillingMode: s.optional(s.lazy(() => globalTableBillingModeSchema)),
      globalTableProvisionedWriteCapacityUnits: s.optional(s.int()),
      globalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: s.optional(
        s.lazy(() => autoScalingSettingsUpdateSchema),
      ),
      globalTableGlobalSecondaryIndexSettingsUpdate: s.optional(
        s.array(s.lazy(() => globalTableGlobalSecondaryIndexSettingsUpdateSchema)),
      ),
      replicaSettingsUpdate: s.optional(s.array(s.lazy(() => replicaSettingsUpdateSchema))),
      _keysMap: {
        globalTableName: "GlobalTableName",
        globalTableBillingMode: "GlobalTableBillingMode",
        globalTableProvisionedWriteCapacityUnits: "GlobalTableProvisionedWriteCapacityUnits",
        globalTableProvisionedWriteCapacityAutoScalingSettingsUpdate:
          "GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate",
        globalTableGlobalSecondaryIndexSettingsUpdate: "GlobalTableGlobalSecondaryIndexSettingsUpdate",
        replicaSettingsUpdate: "ReplicaSettingsUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
