import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VectorCapacity = {
  /** The number of vector search request bytes consumed by a SearchVectors operation. */
  vectorSearchRequestBytes?: number;
  /**
   * The number of vector write request bytes consumed when writing to a vector index. Reported for
   * write operations that modify attributes indexed by a vector index.
   */
  vectorWriteRequestBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorCapacitySchema: Schema<VectorCapacity> = s.object<VectorCapacity>(
  {
    vectorSearchRequestBytes: s.optional(s.float64()),
    vectorWriteRequestBytes: s.optional(s.float64()),
    _keysMap: {
      vectorSearchRequestBytes: "VectorSearchRequestBytes",
      vectorWriteRequestBytes: "VectorWriteRequestBytes",
    },
  },
  { additionalProperties: s.json() },
);
