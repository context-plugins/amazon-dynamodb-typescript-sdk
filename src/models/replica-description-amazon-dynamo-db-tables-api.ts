import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalTableSettingsReplicationModeReplicaDescriptionSchema,
  type GlobalTableSettingsReplicationModeReplicaDescription,
} from "./global-table-settings-replication-mode-replica-description.js";
import {
  onDemandThroughputOverrideSchema,
  type OnDemandThroughputOverride,
} from "./on-demand-throughput-override.js";
import {
  provisionedThroughputOverrideSchema,
  type ProvisionedThroughputOverride,
} from "./provisioned-throughput-override.js";
import {
  replicaGlobalSecondaryIndexDescriptionSchema,
  type ReplicaGlobalSecondaryIndexDescription,
} from "./replica-global-secondary-index-description.js";
import { replicaStatusSchema, type ReplicaStatus } from "./replica-status.js";
import {
  tableClassSummaryAmazonDynamoDbTablesApiSchema,
  type TableClassSummaryAmazonDynamoDbTablesApi,
} from "./table-class-summary-amazon-dynamo-db-tables-api.js";
import {
  tableWarmThroughputDescriptionSchema,
  type TableWarmThroughputDescription,
} from "./table-warm-throughput-description.js";

export type ReplicaDescriptionAmazonDynamoDbTablesApi = {
  /** The name of the Region. */
  regionName?: string;
  /**
   * The current state of the replica: CREATING - The replica is being created. UPDATING - The
   * replica is being updated. DELETING - The replica is being deleted. ACTIVE - The replica is
   * ready for use. REGION_DISABLED - The replica is inaccessible because the Amazon Web Services
   * Region has been disabled. If the Amazon Web Services Region remains inaccessible for more than
   * 20 hours, DynamoDB will remove this replica from the replication group. The replica will not be
   * deleted and replication will stop from and to this region. INACCESSIBLE_ENCRYPTION_CREDENTIALS
   * - The KMS key used to encrypt the table
   */
  replicaStatus?: ReplicaStatus;
  /** The Amazon Resource Name (ARN) of the global table replica. */
  replicaArn?: string;
  /** Detailed information about the replica status. */
  replicaStatusDescription?: string;
  /**
   * Specifies the progress of a Create, Update, or Delete action on the replica as a percentage.
   */
  replicaStatusPercentProgress?: string;
  /** The KMS key of the replica that will be used for KMS encryption. */
  kmsMasterKeyId?: string;
  provisionedThroughputOverride?: ProvisionedThroughputOverride;
  onDemandThroughputOverride?: OnDemandThroughputOverride;
  warmThroughput?: TableWarmThroughputDescription;
  /** Replica-specific global secondary index settings. */
  globalSecondaryIndexes?: ReplicaGlobalSecondaryIndexDescription[];
  /**
   * The time at which the replica was first detected as inaccessible. To determine cause of
   * inaccessibility check the ReplicaStatus property.
   */
  replicaInaccessibleDateTime?: Date;
  replicaTableClassSummary?: TableClassSummaryAmazonDynamoDbTablesApi;
  /**
   * Indicates one of the settings synchronization modes for the global table replica: ENABLED:
   * Indicates that the settings synchronization mode for the global table replica is enabled.
   * DISABLED: Indicates that the settings synchronization mode for the global table replica is
   * disabled. ENABLED_WITH_OVERRIDES: This mode is set by default for a same account global table.
   * Indicates that certain global table settings can be overridden.
   */
  globalTableSettingsReplicationMode?: GlobalTableSettingsReplicationModeReplicaDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaDescriptionAmazonDynamoDbTablesApiSchema: Schema<ReplicaDescriptionAmazonDynamoDbTablesApi> =
  s.object<ReplicaDescriptionAmazonDynamoDbTablesApi>(
    {
      regionName: s.optional(s.string()),
      replicaStatus: s.optional(s.lazy(() => replicaStatusSchema)),
      replicaArn: s.optional(s.string()),
      replicaStatusDescription: s.optional(s.string()),
      replicaStatusPercentProgress: s.optional(s.string()),
      kmsMasterKeyId: s.optional(s.string()),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputOverrideSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputOverrideSchema)),
      warmThroughput: s.optional(s.lazy(() => tableWarmThroughputDescriptionSchema)),
      globalSecondaryIndexes: s.optional(s.array(s.lazy(() => replicaGlobalSecondaryIndexDescriptionSchema))),
      replicaInaccessibleDateTime: s.optional(s.dateTime()),
      replicaTableClassSummary: s.optional(s.lazy(() => tableClassSummaryAmazonDynamoDbTablesApiSchema)),
      globalTableSettingsReplicationMode: s.optional(
        s.lazy(() => globalTableSettingsReplicationModeReplicaDescriptionSchema),
      ),
      _keysMap: {
        regionName: "RegionName",
        replicaStatus: "ReplicaStatus",
        replicaArn: "ReplicaArn",
        replicaStatusDescription: "ReplicaStatusDescription",
        replicaStatusPercentProgress: "ReplicaStatusPercentProgress",
        kmsMasterKeyId: "KMSMasterKeyId",
        provisionedThroughputOverride: "ProvisionedThroughputOverride",
        onDemandThroughputOverride: "OnDemandThroughputOverride",
        warmThroughput: "WarmThroughput",
        globalSecondaryIndexes: "GlobalSecondaryIndexes",
        replicaInaccessibleDateTime: "ReplicaInaccessibleDateTime",
        replicaTableClassSummary: "ReplicaTableClassSummary",
        globalTableSettingsReplicationMode: "GlobalTableSettingsReplicationMode",
      },
    },
    { additionalProperties: s.json() },
  );
