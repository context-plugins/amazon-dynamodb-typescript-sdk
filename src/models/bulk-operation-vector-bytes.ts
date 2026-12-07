import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkOperationVectorBytes = {
  /** The number of bulk put vector bytes used on the vector index. */
  bulkPutVectorBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationVectorBytesSchema: Schema<BulkOperationVectorBytes> =
  s.object<BulkOperationVectorBytes>(
    {
      bulkPutVectorBytes: s.optional(s.int()),
      _keysMap: {
        bulkPutVectorBytes: "BulkPutVectorBytes",
      },
    },
    { additionalProperties: s.json() },
  );
