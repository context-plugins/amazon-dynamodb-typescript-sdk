import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkOperationBytesSchema, type BulkOperationBytes } from "./bulk-operation-bytes.js";
import {
  bulkOperationVectorBytesSchema,
  type BulkOperationVectorBytes,
} from "./bulk-operation-vector-bytes.js";

export type BulkOperationUsage = {
  /** The name or ARN of the table associated with the reported usage. */
  tableName?: string;
  /**
   * The total number of bulk put bytes used by the operation. This value excludes bulk put vector
   * bytes.
   */
  bulkPutBytes?: number;
  table?: BulkOperationBytes;
  /**
   * The bulk put bytes used on each local secondary index affected by the operation, keyed by index
   * name.
   */
  localSecondaryIndexes?: Record<string, BulkOperationBytes>;
  /**
   * The bulk put bytes used on each global secondary index affected by the operation, keyed by
   * index name.
   */
  globalSecondaryIndexes?: Record<string, BulkOperationBytes>;
  /**
   * The bulk put vector bytes used on each vector index affected by the operation, keyed by index
   * name.
   */
  vectorIndexes?: Record<string, BulkOperationVectorBytes>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationUsageSchema: Schema<BulkOperationUsage> = s.object<BulkOperationUsage>(
  {
    tableName: s.optional(s.string()),
    bulkPutBytes: s.optional(s.int()),
    table: s.optional(s.lazy(() => bulkOperationBytesSchema)),
    localSecondaryIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => bulkOperationBytesSchema),
      ),
    ),
    globalSecondaryIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => bulkOperationBytesSchema),
      ),
    ),
    vectorIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => bulkOperationVectorBytesSchema),
      ),
    ),
    _keysMap: {
      tableName: "TableName",
      bulkPutBytes: "BulkPutBytes",
      table: "Table",
      localSecondaryIndexes: "LocalSecondaryIndexes",
      globalSecondaryIndexes: "GlobalSecondaryIndexes",
      vectorIndexes: "VectorIndexes",
    },
  },
  { additionalProperties: s.json() },
);
