import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  returnConsumedCapacityTransactWriteItemsInputSchema,
  type ReturnConsumedCapacityTransactWriteItemsInput,
} from "./return-consumed-capacity-transact-write-items-input.js";
import {
  returnItemCollectionMetricsAmazonDynamoDbBulkOperationApiSchema,
  type ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi,
} from "./return-item-collection-metrics-amazon-dynamo-db-bulk-operation-api.js";
import { transactWriteItemSchema, type TransactWriteItem } from "./transact-write-item.js";

export type TransactWriteItemsInputAmazonDynamoDbTransactionsApi = {
  /**
   * An ordered array of up to 100 TransactWriteItem objects, each of which contains a
   * ConditionCheck, Put, Update, or Delete object. These can operate on items in different tables,
   * but the tables must reside in the same Amazon Web Services account and Region, and no two of
   * them can operate on the same item.
   */
  transactItems: TransactWriteItem[];
  returnConsumedCapacity?: ReturnConsumedCapacityTransactWriteItemsInput;
  /**
   * Determines whether item collection metrics are returned. If set to SIZE, the response includes
   * statistics about item collections (if any), that were modified during the operation and are
   * returned in the response. If set to NONE (the default), no statistics are returned.
   */
  returnItemCollectionMetrics?: ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi;
  /**
   * Providing a ClientRequestToken makes the call to TransactWriteItems idempotent, meaning that
   * multiple identical calls have the same effect as one single call. Although multiple identical
   * calls using the same client request token produce the same result on the server (no side
   * effects), the responses to the calls might not be the same. If the ReturnConsumedCapacity
   * parameter is set, then the initial TransactWriteItems call returns the amount of write capacity
   * units consumed in making the changes. Subsequent TransactWriteItems calls with the same client
   * token return the number of read capacity un
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactWriteItemsInputAmazonDynamoDbTransactionsApiSchema: Schema<TransactWriteItemsInputAmazonDynamoDbTransactionsApi> =
  s.object<TransactWriteItemsInputAmazonDynamoDbTransactionsApi>(
    {
      transactItems: s.array(s.lazy(() => transactWriteItemSchema)),
      returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacityTransactWriteItemsInputSchema)),
      returnItemCollectionMetrics: s.optional(
        s.lazy(() => returnItemCollectionMetricsAmazonDynamoDbBulkOperationApiSchema),
      ),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        transactItems: "TransactItems",
        returnConsumedCapacity: "ReturnConsumedCapacity",
        returnItemCollectionMetrics: "ReturnItemCollectionMetrics",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
