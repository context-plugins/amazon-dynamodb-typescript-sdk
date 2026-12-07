import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type BatchWriteItemOutput = {
  /**
   * A map of tables and requests against those tables that were not processed. The UnprocessedItems
   * value is in the same form as RequestItems, so you can provide this value directly to a
   * subsequent BatchWriteItem operation. For more information, see RequestItems in the Request
   * Parameters section. Each UnprocessedItems entry consists of a table name or table ARN and, for
   * that table, a list of operations to perform (DeleteRequest or PutRequest). DeleteRequest -
   * Perform a DeleteItem operation on the specified item. The item to be deleted is identified by a
   * Key subelement: Key - A map of primary key a
   */
  unprocessedItems?: Record<string, unknown>;
  /**
   * A list of tables that were processed by BatchWriteItem and, for each table, information about
   * any item collections that were affected by individual DeleteItem or PutItem operations. Each
   * entry consists of the following subelements: ItemCollectionKey - The partition key value of the
   * item collection. This is the same as the partition key value of the item. SizeEstimateRangeGB -
   * An estimate of item collection size, expressed in GB. This is a two-element array containing a
   * lower bound and an upper bound for the estimate. The estimate includes the size of all the
   * items in the table, plus the size o
   */
  itemCollectionMetrics?: Record<string, unknown>;
  /**
   * The capacity units consumed by the entire BatchWriteItem operation. Each element consists of:
   * TableName - The table that consumed the provisioned throughput. CapacityUnits - The total
   * number of capacity units consumed. If the table has vector indexes, each element also includes
   * a VectorIndexes field with VectorWriteRequestBytes consumed for each affected vector index.
   */
  consumedCapacity?: ConsumedCapacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchWriteItemOutputSchema: Schema<BatchWriteItemOutput> = s.object<BatchWriteItemOutput>(
  {
    unprocessedItems: s.optional(s.record(s.string(), s.unknown())),
    itemCollectionMetrics: s.optional(s.record(s.string(), s.unknown())),
    consumedCapacity: s.optional(s.array(s.lazy(() => consumedCapacitySchema))),
    _keysMap: {
      unprocessedItems: "UnprocessedItems",
      itemCollectionMetrics: "ItemCollectionMetrics",
      consumedCapacity: "ConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
