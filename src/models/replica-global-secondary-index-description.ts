import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalSecondaryIndexWarmThroughputDescriptionSchema,
  type GlobalSecondaryIndexWarmThroughputDescription,
} from "./global-secondary-index-warm-throughput-description.js";
import {
  onDemandThroughputOverrideSchema,
  type OnDemandThroughputOverride,
} from "./on-demand-throughput-override.js";
import {
  provisionedThroughputOverrideSchema,
  type ProvisionedThroughputOverride,
} from "./provisioned-throughput-override.js";

export type ReplicaGlobalSecondaryIndexDescription = {
  /** The name of the global secondary index. */
  indexName?: string;
  provisionedThroughputOverride?: ProvisionedThroughputOverride;
  onDemandThroughputOverride?: OnDemandThroughputOverride;
  warmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexDescriptionSchema: Schema<ReplicaGlobalSecondaryIndexDescription> =
  s.object<ReplicaGlobalSecondaryIndexDescription>(
    {
      indexName: s.optional(s.string()),
      provisionedThroughputOverride: s.optional(s.lazy(() => provisionedThroughputOverrideSchema)),
      onDemandThroughputOverride: s.optional(s.lazy(() => onDemandThroughputOverrideSchema)),
      warmThroughput: s.optional(s.lazy(() => globalSecondaryIndexWarmThroughputDescriptionSchema)),
      _keysMap: {
        indexName: "IndexName",
        provisionedThroughputOverride: "ProvisionedThroughputOverride",
        onDemandThroughputOverride: "OnDemandThroughputOverride",
        warmThroughput: "WarmThroughput",
      },
    },
    { additionalProperties: s.json() },
  );
