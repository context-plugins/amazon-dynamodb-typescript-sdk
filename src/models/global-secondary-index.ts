import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { projectionSchema, type Projection } from "./projection.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { warmThroughputSchema, type WarmThroughput } from "./warm-throughput.js";

export type GlobalSecondaryIndex = {
  /**
   * The name of the global secondary index. The name must be unique among all other indexes on this
   * table.
   */
  indexName: string;
  /**
   * The complete key schema for a global secondary index, which consists of one or more pairs of
   * attribute names and key types: HASH - partition key RANGE - sort key The partition key of an
   * item is also known as its hash attribute. The term "hash attribute" derives from DynamoDB's
   * usage of an internal hash function to evenly distribute data items across partitions, based on
   * their partition key values. The sort key of an item is also known as its range attribute. The
   * term "range attribute" derives from the way DynamoDB stores items with the same partition key
   * physically close together, in sorted or
   */
  keySchema: KeySchemaElement[];
  projection: Projection;
  provisionedThroughput?: ProvisionedThroughput;
  onDemandThroughput?: OnDemandThroughput;
  warmThroughput?: WarmThroughput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalSecondaryIndexSchema: Schema<GlobalSecondaryIndex> = s.object<GlobalSecondaryIndex>(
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
