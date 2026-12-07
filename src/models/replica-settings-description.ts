import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsDescriptionSchema,
  type AutoScalingSettingsDescription,
} from "./auto-scaling-settings-description.js";
import { billingModeSummarySchema, type BillingModeSummary } from "./billing-mode-summary.js";
import {
  replicaGlobalSecondaryIndexSettingsDescriptionSchema,
  type ReplicaGlobalSecondaryIndexSettingsDescription,
} from "./replica-global-secondary-index-settings-description.js";
import {
  replicaStatusReplicaSettingsDescriptionSchema,
  type ReplicaStatusReplicaSettingsDescription,
} from "./replica-status-replica-settings-description.js";
import { tableClassSummarySchema, type TableClassSummary } from "./table-class-summary.js";

export type ReplicaSettingsDescription = {
  /** The Region name of the replica. */
  regionName: string;
  /**
   * The current state of the Region: CREATING - The Region is being created. UPDATING - The Region
   * is being updated. DELETING - The Region is being deleted. ACTIVE - The Region is ready for use.
   */
  replicaStatus?: ReplicaStatusReplicaSettingsDescription;
  replicaBillingModeSummary?: BillingModeSummary;
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException. For more information, see Specifying Read and Write Requirements in the
   * Amazon DynamoDB Developer Guide.
   */
  replicaProvisionedReadCapacityUnits?: number;
  replicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   * For more information, see Specifying Read and Write Requirements in the Amazon DynamoDB
   * Developer Guide.
   */
  replicaProvisionedWriteCapacityUnits?: number;
  replicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /** Replica global secondary index settings for the global table. */
  replicaGlobalSecondaryIndexSettings?: ReplicaGlobalSecondaryIndexSettingsDescription[];
  replicaTableClassSummary?: TableClassSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSettingsDescriptionSchema: Schema<ReplicaSettingsDescription> =
  s.object<ReplicaSettingsDescription>(
    {
      regionName: s.string(),
      replicaStatus: s.optional(s.lazy(() => replicaStatusReplicaSettingsDescriptionSchema)),
      replicaBillingModeSummary: s.optional(s.lazy(() => billingModeSummarySchema)),
      replicaProvisionedReadCapacityUnits: s.optional(s.int()),
      replicaProvisionedReadCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      replicaProvisionedWriteCapacityUnits: s.optional(s.int()),
      replicaProvisionedWriteCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      replicaGlobalSecondaryIndexSettings: s.optional(
        s.array(s.lazy(() => replicaGlobalSecondaryIndexSettingsDescriptionSchema)),
      ),
      replicaTableClassSummary: s.optional(s.lazy(() => tableClassSummarySchema)),
      _keysMap: {
        regionName: "RegionName",
        replicaStatus: "ReplicaStatus",
        replicaBillingModeSummary: "ReplicaBillingModeSummary",
        replicaProvisionedReadCapacityUnits: "ReplicaProvisionedReadCapacityUnits",
        replicaProvisionedReadCapacityAutoScalingSettings:
          "ReplicaProvisionedReadCapacityAutoScalingSettings",
        replicaProvisionedWriteCapacityUnits: "ReplicaProvisionedWriteCapacityUnits",
        replicaProvisionedWriteCapacityAutoScalingSettings:
          "ReplicaProvisionedWriteCapacityAutoScalingSettings",
        replicaGlobalSecondaryIndexSettings: "ReplicaGlobalSecondaryIndexSettings",
        replicaTableClassSummary: "ReplicaTableClassSummary",
      },
    },
    { additionalProperties: s.json() },
  );
