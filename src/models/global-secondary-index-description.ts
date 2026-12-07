import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalSecondaryIndexWarmThroughputDescriptionSchema,
  type GlobalSecondaryIndexWarmThroughputDescription,
} from "./global-secondary-index-warm-throughput-description.js";
import { indexStatusSchema, type IndexStatus } from "./index-status.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { projectionSchema, type Projection } from "./projection.js";
import {
  provisionedThroughputDescriptionSchema,
  type ProvisionedThroughputDescription,
} from "./provisioned-throughput-description.js";

export type GlobalSecondaryIndexDescription = {
  /** The name of the global secondary index. */
  indexName?: string;
  /**
   * The complete key schema for a global secondary index, which consists of one or more pairs of
   * attribute names and key types: HASH - partition key RANGE - sort key The partition key of an
   * item is also known as its hash attribute. The term "hash attribute" derives from DynamoDB's
   * usage of an internal hash function to evenly distribute data items across partitions, based on
   * their partition key values. The sort key of an item is also known as its range attribute. The
   * term "range attribute" derives from the way DynamoDB stores items with the same partition key
   * physically close together, in sorted or
   */
  keySchema?: KeySchemaElement[];
  projection?: Projection;
  /**
   * The current state of the global secondary index: CREATING - The index is being created.
   * UPDATING - The index is being updated. DELETING - The index is being deleted. ACTIVE - The
   * index is ready for use.
   */
  indexStatus?: IndexStatus;
  /**
   * Indicates whether the index is currently backfilling. Backfilling is the process of reading
   * items from the table and determining whether they can be added to the index. (Not all items
   * will qualify: For example, a partition key cannot have any duplicate values.) If an item can be
   * added to the index, DynamoDB will do so. After all items have been processed, the backfilling
   * operation is complete and Backfilling is false. You can delete an index that is being created
   * during the Backfilling phase when IndexStatus is set to CREATING and Backfilling is true. You
   * can't delete the index that is being c
   */
  backfilling?: boolean;
  provisionedThroughput?: ProvisionedThroughputDescription;
  /**
   * The total size of the specified index, in bytes. DynamoDB updates this value approximately
   * every six hours. Recent changes might not be reflected in this value.
   */
  indexSizeBytes?: number;
  /**
   * The number of items in the specified index. DynamoDB updates this value approximately every six
   * hours. Recent changes might not be reflected in this value.
   */
  itemCount?: number;
  /** The Amazon Resource Name (ARN) that uniquely identifies the index. */
  indexArn?: string;
  onDemandThroughput?: OnDemandThroughput;
  warmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalSecondaryIndexDescriptionSchema: Schema<GlobalSecondaryIndexDescription> =
  s.object<GlobalSecondaryIndexDescription>(
    {
      indexName: s.optional(s.string()),
      keySchema: s.optional(s.array(s.lazy(() => keySchemaElementSchema))),
      projection: s.optional(s.lazy(() => projectionSchema)),
      indexStatus: s.optional(s.lazy(() => indexStatusSchema)),
      backfilling: s.optional(s.boolean()),
      provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputDescriptionSchema)),
      indexSizeBytes: s.optional(s.int()),
      itemCount: s.optional(s.int()),
      indexArn: s.optional(s.string()),
      onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
      warmThroughput: s.optional(s.lazy(() => globalSecondaryIndexWarmThroughputDescriptionSchema)),
      _keysMap: {
        indexName: "IndexName",
        keySchema: "KeySchema",
        projection: "Projection",
        indexStatus: "IndexStatus",
        backfilling: "Backfilling",
        provisionedThroughput: "ProvisionedThroughput",
        indexSizeBytes: "IndexSizeBytes",
        itemCount: "ItemCount",
        indexArn: "IndexArn",
        onDemandThroughput: "OnDemandThroughput",
        warmThroughput: "WarmThroughput",
      },
    },
    { additionalProperties: s.json() },
  );
