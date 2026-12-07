import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether item collection metrics are returned. If set to SIZE, the response includes
 * statistics about item collections (if any), that were modified during the operation and are
 * returned in the response. If set to NONE (the default), no statistics are returned.
 */
export const ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi = {
  Size: "SIZE",
  None: "NONE",
} as const;
export type ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi =
  | (typeof ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi)[keyof typeof ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi]
  | (string & {});

export const returnItemCollectionMetricsAmazonDynamoDbBulkOperationApiSchema: EnumSchema<ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi> =
  s.enumOf<ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi>(
    ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi,
  );
