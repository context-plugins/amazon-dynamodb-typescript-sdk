import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { projectionSchema, type Projection } from "./projection.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { warmThroughputSchema, type WarmThroughput } from "./warm-throughput.js";

export type CreateGlobalSecondaryIndexAction = {
  /** The name of the global secondary index to be created. */
  indexName: string;
  /**
   * The key schema for the global secondary index. Global secondary index supports up to 4
   * partition and up to 4 sort keys.
   */
  keySchema: KeySchemaElement[];
  projection: Projection;
  provisionedThroughput?: ProvisionedThroughput;
  onDemandThroughput?: OnDemandThroughput;
  warmThroughput?: WarmThroughput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalSecondaryIndexActionSchema: Schema<CreateGlobalSecondaryIndexAction> =
  s.object<CreateGlobalSecondaryIndexAction>(
    {
      indexName: s.string(),
      keySchema: s.array(s.lazy(() => keySchemaElementSchema)),
      projection: projectionSchema,
      provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputSchema)),
      onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
      warmThroughput: s.optional(s.lazy(() => warmThroughputSchema)),
      _keysMap: {
        indexName: "IndexName",
        keySchema: "KeySchema",
        projection: "Projection",
        provisionedThroughput: "ProvisionedThroughput",
        onDemandThroughput: "OnDemandThroughput",
        warmThroughput: "WarmThroughput",
      },
    },
    { additionalProperties: s.json() },
  );
