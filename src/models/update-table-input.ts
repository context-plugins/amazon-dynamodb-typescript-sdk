import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDefinitionSchema, type AttributeDefinition } from "./attribute-definition.js";
import {
  billingModeUpdateTableInputSchema,
  type BillingModeUpdateTableInput,
} from "./billing-mode-update-table-input.js";
import {
  globalSecondaryIndexUpdateSchema,
  type GlobalSecondaryIndexUpdate,
} from "./global-secondary-index-update.js";
import {
  globalTableSettingsReplicationModeUpdateTableInputSchema,
  type GlobalTableSettingsReplicationModeUpdateTableInput,
} from "./global-table-settings-replication-mode-update-table-input.js";
import {
  globalTableWitnessGroupUpdateSchema,
  type GlobalTableWitnessGroupUpdate,
} from "./global-table-witness-group-update.js";
import {
  multiRegionConsistencyUpdateTableInputSchema,
  type MultiRegionConsistencyUpdateTableInput,
} from "./multi-region-consistency-update-table-input.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { replicationGroupUpdateSchema, type ReplicationGroupUpdate } from "./replication-group-update.js";
import { sseSpecificationSchema, type SseSpecification } from "./sse-specification.js";
import { streamSpecificationSchema, type StreamSpecification } from "./stream-specification.js";
import {
  tableClassUpdateTableInputSchema,
  type TableClassUpdateTableInput,
} from "./table-class-update-table-input.js";
import { vectorIndexUpdateSchema, type VectorIndexUpdate } from "./vector-index-update.js";
import { warmThroughputSchema, type WarmThroughput } from "./warm-throughput.js";

export type UpdateTableInput = {
  /**
   * An array of attributes that describe the key schema for the table and indexes. If you are
   * adding a new global secondary index to the table, AttributeDefinitions must include the key
   * element(s) of the new index.
   */
  attributeDefinitions?: AttributeDefinition[];
  /**
   * The name of the table to be updated. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /**
   * Controls how you are charged for read and write throughput and how you manage capacity. When
   * switching from pay-per-request to provisioned capacity, initial provisioned capacity values
   * must be set. The initial provisioned capacity values are estimated based on the consumed read
   * and write capacity of your table and global secondary indexes over the past 30 minutes.
   * PAY_PER_REQUEST - We recommend using PAY_PER_REQUEST for most DynamoDB workloads.
   * PAY_PER_REQUEST sets the billing mode to On-demand capacity mode. PROVISIONED - We recommend
   * using PROVISIONED for steady workloads with predictable gr
   */
  billingMode?: BillingModeUpdateTableInput;
  provisionedThroughput?: ProvisionedThroughput;
  /**
   * An array of one or more global secondary indexes for the table. For each index in the array,
   * you can request one action: Create - add a new global secondary index to the table. Update -
   * modify the provisioned throughput settings of an existing global secondary index. Delete -
   * remove a global secondary index from the table. You can create or delete only one global
   * secondary index per UpdateTable operation. For more information, see Managing Global Secondary
   * Indexes in the Amazon DynamoDB Developer Guide.
   */
  globalSecondaryIndexUpdates?: GlobalSecondaryIndexUpdate[];
  streamSpecification?: StreamSpecification;
  sseSpecification?: SseSpecification;
  /** A list of replica update actions (create, delete, update, or disassociate) for the table. */
  replicaUpdates?: ReplicationGroupUpdate[];
  /**
   * The table class of the table to be updated. Valid values are STANDARD and
   * STANDARD_INFREQUENT_ACCESS.
   */
  tableClass?: TableClassUpdateTableInput;
  /**
   * Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.
   */
  deletionProtectionEnabled?: boolean;
  /**
   * Specifies the consistency mode for a new global table. This parameter is only valid when you
   * create a global table by specifying one or more Create actions in the ReplicaUpdates action
   * list. You can specify one of the following consistency modes: EVENTUAL: Configures a new global
   * table for multi-Region eventual consistency (MREC). This is the default consistency mode for
   * global tables. STRONG: Configures a new global table for multi-Region strong consistency
   * (MRSC). If you don't specify this field, the global table consistency mode defaults to
   * EVENTUAL. For more information about global tables
   */
  multiRegionConsistency?: MultiRegionConsistencyUpdateTableInput;
  /**
   * A list of witness updates for a MRSC global table. A witness provides a cost-effective
   * alternative to a full replica in a MRSC global table by maintaining replicated change data
   * written to global table replicas. You cannot perform read or write operations on a witness. For
   * each witness, you can request one action: Create - add a new witness to the global table.
   * Delete - remove a witness from the global table. You can create or delete only one witness per
   * UpdateTable operation. For more information, see Multi-Region strong consistency (MRSC) in the
   * Amazon DynamoDB Developer Guide
   */
  globalTableWitnessUpdates?: GlobalTableWitnessGroupUpdate[];
  onDemandThroughput?: OnDemandThroughput;
  warmThroughput?: WarmThroughput;
  /**
   * Controls the settings replication mode for a global table replica. This attribute can be
   * defined using UpdateTable operation only on a regional table with values: ENABLED: Defines
   * settings replication on a regional table to be used as a source table for creating
   * Multi-Account Global Table. DISABLED: Remove settings replication on a regional table. Settings
   * replication needs to be defined to ENABLED again in order to create a Multi-Account Global
   * Table using this table.
   */
  globalTableSettingsReplicationMode?: GlobalTableSettingsReplicationModeUpdateTableInput;
  /**
   * Specifies whether disassociation protection is enabled (true) or disabled (false) for the local
   * replica of a multi-Region eventual consistency (MREC) global table using Version 2019.11.21.
   * Disassociation protection is enabled by default. If you omit this parameter, the existing
   * setting is unchanged. This setting is independent of DeletionProtectionEnabled. You can't
   * combine this change with any other change in the same UpdateTable request.
   */
  disassociationProtectionEnabled?: boolean;
  /**
   * A list of vector indexes to be added to or removed from the table. You can add or remove one
   * vector index for each UpdateTable operation. To add a vector index, specify IndexName,
   * VectorAttribute, Dimensions, DistanceFunction, and Projection. To remove a vector index,
   * specify only the IndexName.
   */
  vectorIndexUpdates?: VectorIndexUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTableInputSchema: Schema<UpdateTableInput> = s.object<UpdateTableInput>(
  {
    attributeDefinitions: s.optional(s.array(s.lazy(() => attributeDefinitionSchema))),
    tableName: s.string(),
    billingMode: s.optional(s.lazy(() => billingModeUpdateTableInputSchema)),
    provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputSchema)),
    globalSecondaryIndexUpdates: s.optional(s.array(s.lazy(() => globalSecondaryIndexUpdateSchema))),
    streamSpecification: s.optional(s.lazy(() => streamSpecificationSchema)),
    sseSpecification: s.optional(s.lazy(() => sseSpecificationSchema)),
    replicaUpdates: s.optional(s.array(s.lazy(() => replicationGroupUpdateSchema))),
    tableClass: s.optional(s.lazy(() => tableClassUpdateTableInputSchema)),
    deletionProtectionEnabled: s.optional(s.boolean()),
    multiRegionConsistency: s.optional(s.lazy(() => multiRegionConsistencyUpdateTableInputSchema)),
    globalTableWitnessUpdates: s.optional(s.array(s.lazy(() => globalTableWitnessGroupUpdateSchema))),
    onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
    warmThroughput: s.optional(s.lazy(() => warmThroughputSchema)),
    globalTableSettingsReplicationMode: s.optional(
      s.lazy(() => globalTableSettingsReplicationModeUpdateTableInputSchema),
    ),
    disassociationProtectionEnabled: s.optional(s.boolean()),
    vectorIndexUpdates: s.optional(s.array(s.lazy(() => vectorIndexUpdateSchema))),
    _keysMap: {
      attributeDefinitions: "AttributeDefinitions",
      tableName: "TableName",
      billingMode: "BillingMode",
      provisionedThroughput: "ProvisionedThroughput",
      globalSecondaryIndexUpdates: "GlobalSecondaryIndexUpdates",
      streamSpecification: "StreamSpecification",
      sseSpecification: "SSESpecification",
      replicaUpdates: "ReplicaUpdates",
      tableClass: "TableClass",
      deletionProtectionEnabled: "DeletionProtectionEnabled",
      multiRegionConsistency: "MultiRegionConsistency",
      globalTableWitnessUpdates: "GlobalTableWitnessUpdates",
      onDemandThroughput: "OnDemandThroughput",
      warmThroughput: "WarmThroughput",
      globalTableSettingsReplicationMode: "GlobalTableSettingsReplicationMode",
      disassociationProtectionEnabled: "DisassociationProtectionEnabled",
      vectorIndexUpdates: "VectorIndexUpdates",
    },
  },
  { additionalProperties: s.json() },
);
