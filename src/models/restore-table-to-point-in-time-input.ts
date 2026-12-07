import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingModeOverrideSchema, type BillingModeOverride } from "./billing-mode-override.js";
import { globalSecondaryIndexSchema, type GlobalSecondaryIndex } from "./global-secondary-index.js";
import { localSecondaryIndexSchema, type LocalSecondaryIndex } from "./local-secondary-index.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { sseSpecificationSchema, type SseSpecification } from "./sse-specification.js";
import { vectorIndexSchema, type VectorIndex } from "./vector-index.js";

export type RestoreTableToPointInTimeInput = {
  /** The DynamoDB table that will be restored. This value is an Amazon Resource Name (ARN). */
  sourceTableArn?: string;
  /** Name of the source table that is being restored. */
  sourceTableName?: string;
  /** The name of the new table to which it must be restored to. */
  targetTableName: string;
  /**
   * Restore the table to the latest possible time. LatestRestorableDateTime is typically 5 minutes
   * before the current time.
   */
  useLatestRestorableTime?: boolean;
  /** Time in the past to restore the table to. */
  restoreDateTime?: Date;
  /** The billing mode of the restored table. */
  billingModeOverride?: BillingModeOverride;
  /**
   * List of global secondary indexes for the restored table. The indexes provided should match
   * existing secondary indexes. You can choose to exclude some or all of the indexes at the time of
   * restore. The WarmThroughput setting is not supported on global secondary indexes when you use
   * RestoreTableToPointInTime. Although WarmThroughput appears in the shared index definition,
   * including it in a GlobalSecondaryIndexOverride entry causes the request to fail with a
   * validation error.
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
   * The vector indexes for the restored table. If not specified, all vector indexes from the source
   * table are restored. The indexes provided must match existing vector indexes from the source
   * table. You can choose to exclude some or all of the vector indexes at the time of restore.
   */
  vectorIndexOverride?: VectorIndex[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreTableToPointInTimeInputSchema: Schema<RestoreTableToPointInTimeInput> =
  s.object<RestoreTableToPointInTimeInput>(
    {
      sourceTableArn: s.optional(s.string()),
      sourceTableName: s.optional(s.string()),
      targetTableName: s.string(),
      useLatestRestorableTime: s.optional(s.boolean()),
      restoreDateTime: s.optional(s.dateTime()),
      billingModeOverride: s.optional(s.lazy(() => billingModeOverrideSchema)),
      globalSecondaryIndexOverride: s.optional(s.array(s.lazy(() => globalSecondaryIndexSchema))),
      localSecondaryIndexOverride: s.optional(s.array(s.lazy(() => localSecondaryIndexSchema))),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputSchema)),
      sseSpecificationOverride: s.optional(s.lazy(() => sseSpecificationSchema)),
      vectorIndexOverride: s.optional(s.array(s.lazy(() => vectorIndexSchema))),
      _keysMap: {
        sourceTableArn: "SourceTableArn",
        sourceTableName: "SourceTableName",
        targetTableName: "TargetTableName",
        useLatestRestorableTime: "UseLatestRestorableTime",
        restoreDateTime: "RestoreDateTime",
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
