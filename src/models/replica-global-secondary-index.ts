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

export type ReplicaGlobalSecondaryIndex = {
  /** The name of the global secondary index. */
  indexName: string;
  provisionedThroughputOverride?: ProvisionedThroughputOverride;
  onDemandThroughputOverride?: OnDemandThroughputOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexSchema: Schema<ReplicaGlobalSecondaryIndex> =
  s.object<ReplicaGlobalSecondaryIndex>(
    {
      indexName: s.string(),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputOverrideSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputOverrideSchema)),
      _keysMap: {
        indexName: "IndexName",
        provisionedThroughputOverride: "ProvisionedThroughputOverride",
        onDemandThroughputOverride: "OnDemandThroughputOverride",
      },
    },
    { additionalProperties: s.json() },
  );
