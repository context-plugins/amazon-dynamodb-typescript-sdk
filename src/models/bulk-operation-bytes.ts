import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkOperationBytes = {
  /** The number of bulk put bytes. */
  bulkPutBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationBytesSchema: Schema<BulkOperationBytes> = s.object<BulkOperationBytes>(
  {
    bulkPutBytes: s.optional(s.int()),
    _keysMap: {
      bulkPutBytes: "BulkPutBytes",
    },
  },
  { additionalProperties: s.json() },
);
