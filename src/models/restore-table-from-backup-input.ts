import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingModeOverrideSchema, type BillingModeOverride } from "./billing-mode-override.js";
import { globalSecondaryIndexSchema, type GlobalSecondaryIndex } from "./global-secondary-index.js";
import { localSecondaryIndexSchema, type LocalSecondaryIndex } from "./local-secondary-index.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { sseSpecificationSchema, type SseSpecification } from "./sse-specification.js";
import { vectorIndexSchema, type VectorIndex } from "./vector-index.js";

export type RestoreTableFromBackupInput = {
  /** The name of the new table to which the backup must be restored. */
  targetTableName: string;
  /** The Amazon Resource Name (ARN) associated with the backup. */
  backupArn: string;
  /** The billing mode of the restored table. */
  billingModeOverride?: BillingModeOverride;
  /**
   * List of global secondary indexes for the restored table. The indexes provided should match
   * existing secondary indexes. You can choose to exclude some or all of the indexes at the time of
   * restore.
   */
  globalSecondaryIndexOverride?: GlobalSecondaryIndex[];
  /**
   * List of local secondary indexes for the restored table. The indexes provided should match
   * existing secondary indexes. You can choose to exclude some or all of the indexes at the time of
   * restore.
   */
  localSecondaryIndexOverride?: LocalSecondaryIndex[];
  provisionedThroughputOverride?: ProvisionedThroughput;
  onDemandThroughputOverride?: OnDemandThroughput;
  sseSpecificationOverride?: SseSpecification;
  /**
   * The vector indexes for the restored table. If not specified, all vector indexes from the backup
   * are restored. The indexes provided must match existing vector indexes from the backup. You can
   * choose to exclude some or all of the vector indexes at the time of restore.
   */
  vectorIndexOverride?: VectorIndex[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreTableFromBackupInputSchema: Schema<RestoreTableFromBackupInput> =
  s.object<RestoreTableFromBackupInput>(
    {
      targetTableName: s.string(),
      backupArn: s.string(),
      billingModeOverride: s.optional(s.lazy(() => billingModeOverrideSchema)),
      globalSecondaryIndexOverride: s.optional(s.array(s.lazy(() => globalSecondaryIndexSchema))),
      localSecondaryIndexOverride: s.optional(s.array(s.lazy(() => localSecondaryIndexSchema))),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputSchema)),
      sseSpecificationOverride: s.optional(s.lazy(() => sseSpecificationSchema)),
      vectorIndexOverride: s.optional(s.array(s.lazy(() => vectorIndexSchema))),
      _keysMap: {
        targetTableName: "TargetTableName",
        backupArn: "BackupArn",
        billingModeOverride: "BillingModeOverride",
        globalSecondaryIndexOverride: "GlobalSecondaryIndexOverride",
        localSecondaryIndexOverride: "LocalSecondaryIndexOverride",
        provisionedThroughputOverride: "ProvisionedThroughputOverride",
        onDemandThroughputOverride: "OnDemandThroughputOverride",
        sseSpecificationOverride: "SSESpecificationOverride",
        vectorIndexOverride: "VectorIndexOverride",
      },
    },
    { additionalProperties: s.json() },
  );
