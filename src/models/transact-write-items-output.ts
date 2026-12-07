import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type TransactWriteItemsOutput = {
  /**
   * The capacity units consumed by the entire TransactWriteItems operation. The values of the list
   * are ordered according to the ordering of the TransactItems request parameter. If the table has
   * vector indexes, each element also includes a VectorIndexes field with VectorWriteRequestBytes
   * consumed for each affected vector index.
   */
  consumedCapacity?: ConsumedCapacity[];
  /**
   * A list of tables that were processed by TransactWriteItems and, for each table, information
   * about any item collections that were affected by individual UpdateItem, PutItem, or DeleteItem
   * operations.
   */
  itemCollectionMetrics?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactWriteItemsOutputSchema: Schema<TransactWriteItemsOutput> =
  s.object<TransactWriteItemsOutput>(
    {
      consumedCapacity: s.optional(s.array(s.lazy(() => consumedCapacitySchema))),
      itemCollectionMetrics: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        consumedCapacity: "ConsumedCapacity",
        itemCollectionMetrics: "ItemCollectionMetrics",
      },
    },
    { additionalProperties: s.json() },
  );
