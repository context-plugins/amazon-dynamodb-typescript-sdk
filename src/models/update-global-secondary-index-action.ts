import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { warmThroughputSchema, type WarmThroughput } from "./warm-throughput.js";

export type UpdateGlobalSecondaryIndexAction = {
  /** The name of the global secondary index to be updated. */
  indexName: string;
  provisionedThroughput?: ProvisionedThroughput;
  onDemandThroughput?: OnDemandThroughput;
  warmThroughput?: WarmThroughput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGlobalSecondaryIndexActionSchema: Schema<UpdateGlobalSecondaryIndexAction> =
  s.object<UpdateGlobalSecondaryIndexAction>(
    {
      indexName: s.string(),
      provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputSchema)),
      onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
      warmThroughput: s.optional(s.lazy(() => warmThroughputSchema)),
      _keysMap: {
        indexName: "IndexName",
        provisionedThroughput: "ProvisionedThroughput",
        onDemandThroughput: "OnDemandThroughput",
        warmThroughput: "WarmThroughput",
      },
    },
    { additionalProperties: s.json() },
  );
