import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { projectionSchema, type Projection } from "./projection.js";

export type LocalSecondaryIndexInfo = {
  /** Represents the name of the local secondary index. */
  indexName?: string;
  /**
   * The complete key schema for a local secondary index, which consists of one or more pairs of
   * attribute names and key types: HASH - partition key RANGE - sort key The partition key of an
   * item is also known as its hash attribute. The term "hash attribute" derives from DynamoDB's
   * usage of an internal hash function to evenly distribute data items across partitions, based on
   * their partition key values. The sort key of an item is also known as its range attribute. The
   * term "range attribute" derives from the way DynamoDB stores items with the same partition key
   * physically close together, in sorted ord
   */
  keySchema?: KeySchemaElement[];
  projection?: Projection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localSecondaryIndexInfoSchema: Schema<LocalSecondaryIndexInfo> =
  s.object<LocalSecondaryIndexInfo>(
    {
      indexName: s.optional(s.string()),
      keySchema: s.optional(s.array(s.lazy(() => keySchemaElementSchema))),
      projection: s.optional(s.lazy(() => projectionSchema)),
      _keysMap: {
        indexName: "IndexName",
        keySchema: "KeySchema",
        projection: "Projection",
      },
    },
    { additionalProperties: s.json() },
  );
