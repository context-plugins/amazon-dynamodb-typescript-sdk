import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onDemandThroughputOverrideSchema,
  type OnDemandThroughputOverride,
} from "./on-demand-throughput-override.js";
import {
  provisionedThroughputOverrideSchema,
  type ProvisionedThroughputOverride,
} from "./provisioned-throughput-override.js";
import {
  replicaGlobalSecondaryIndexSchema,
  type ReplicaGlobalSecondaryIndex,
} from "./replica-global-secondary-index.js";
import { tableClassOverrideSchema, type TableClassOverride } from "./table-class-override.js";

export type UpdateReplicationGroupMemberAction = {
  /** The Region where the replica exists. */
  regionName: string;
  /**
   * The KMS key of the replica that should be used for KMS encryption. To specify a key, use its
   * key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide
   * this parameter if the key is different from the default DynamoDB KMS key alias/aws/dynamodb.
   */
  kmsMasterKeyId?: string;
  provisionedThroughputOverride?: ProvisionedThroughputOverride;
  onDemandThroughputOverride?: OnDemandThroughputOverride;
  /** Replica-specific global secondary index settings. */
  globalSecondaryIndexes?: ReplicaGlobalSecondaryIndex[];
  /** Replica-specific table class. If not specified, uses the source table's table class. */
  tableClassOverride?: TableClassOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReplicationGroupMemberActionSchema: Schema<UpdateReplicationGroupMemberAction> =
  s.object<UpdateReplicationGroupMemberAction>(
    {
      regionName: s.string(),
      kmsMasterKeyId: s.optional(s.string()),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputOverrideSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputOverrideSchema)),
      globalSecondaryIndexes: s.optional(s.array(s.lazy(() => replicaGlobalSecondaryIndexSchema))),
      tableClassOverride: s.optional(s.lazy(() => tableClassOverrideSchema)),
      _keysMap: {
        regionName: "RegionName",
        kmsMasterKeyId: "KMSMasterKeyId",
        provisionedThroughputOverride: "ProvisionedThroughputOverride",
        onDemandThroughputOverride: "OnDemandThroughputOverride",
        globalSecondaryIndexes: "GlobalSecondaryIndexes",
        tableClassOverride: "TableClassOverride",
      },
    },
    { additionalProperties: s.json() },
  );
