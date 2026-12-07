import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecordsInput = {
  /**
   * A shard iterator that was retrieved from a previous GetShardIterator operation. This iterator
   * can be used to access the stream records in this shard.
   */
  shardIterator: string;
  /** The maximum number of records to return from the shard. The upper limit is 1000. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecordsInputSchema: Schema<GetRecordsInput> = s.object<GetRecordsInput>(
  {
    shardIterator: s.string(),
    limit: s.optional(s.int()),
    _keysMap: {
      shardIterator: "ShardIterator",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
