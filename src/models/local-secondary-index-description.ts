import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { projectionSchema, type Projection } from "./projection.js";

export type LocalSecondaryIndexDescription = {
  /** Represents the name of the local secondary index. */
  indexName?: string;
  /**
   * The complete key schema for the local secondary index, consisting of one or more pairs of
   * attribute names and key types: HASH - partition key RANGE - sort key The partition key of an
   * item is also known as its hash attribute. The term "hash attribute" derives from DynamoDB's
   * usage of an internal hash function to evenly distribute data items across partitions, based on
   * their partition key values. The sort key of an item is also known as its range attribute. The
   * term "range attribute" derives from the way DynamoDB stores items with the same partition key
   * physically close together, in sorted order
   */
  keySchema?: KeySchemaElement[];
  projection?: Projection;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localSecondaryIndexDescriptionSchema: Schema<LocalSecondaryIndexDescription> =
  s.object<LocalSecondaryIndexDescription>(
    {
      indexName: s.optional(s.string()),
      keySchema: s.optional(s.array(s.lazy(() => keySchemaElementSchema))),
      projection: s.optional(s.lazy(() => projectionSchema)),
      indexSizeBytes: s.optional(s.int()),
      itemCount: s.optional(s.int()),
      indexArn: s.optional(s.string()),
      _keysMap: {
        indexName: "IndexName",
        keySchema: "KeySchema",
        projection: "Projection",
        indexSizeBytes: "IndexSizeBytes",
        itemCount: "ItemCount",
        indexArn: "IndexArn",
      },
    },
    { additionalProperties: s.json() },
  );
