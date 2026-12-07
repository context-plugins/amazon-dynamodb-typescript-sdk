import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";
import {
  returnItemCollectionMetricsSchema,
  type ReturnItemCollectionMetrics,
} from "./return-item-collection-metrics.js";

export type BatchWriteItemInput = {
  /**
   * A map of one or more table names or table ARNs and, for each table, a list of operations to be
   * performed (DeleteRequest or PutRequest). Each element in the map consists of the following:
   * DeleteRequest - Perform a DeleteItem operation on the specified item. The item to be deleted is
   * identified by a Key subelement: Key - A map of primary key attribute values that uniquely
   * identify the item. Each entry in this map consists of an attribute name and an attribute value.
   * For each primary key, you must provide all of the key attributes. For example, with a simple
   * primary key, you only need to provide
   */
  requestItems: Record<string, unknown>;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * Determines whether item collection metrics are returned. If set to SIZE, the response includes
   * statistics about item collections, if any, that were modified during the operation are returned
   * in the response. If set to NONE (the default), no statistics are returned.
   */
  returnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchWriteItemInputSchema: Schema<BatchWriteItemInput> = s.object<BatchWriteItemInput>(
  {
    requestItems: s.record(s.string(), s.unknown()),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    returnItemCollectionMetrics: s.optional(s.lazy(() => returnItemCollectionMetricsSchema)),
    _keysMap: {
      requestItems: "RequestItems",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      returnItemCollectionMetrics: "ReturnItemCollectionMetrics",
    },
  },
  { additionalProperties: s.json() },
);
