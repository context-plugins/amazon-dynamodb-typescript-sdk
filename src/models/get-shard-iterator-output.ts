import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetShardIteratorOutput = {
  /**
   * The position in the shard from which to start reading stream records sequentially. A shard
   * iterator specifies this position using the sequence number of a stream record in a shard.
   */
  shardIterator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getShardIteratorOutputSchema: Schema<GetShardIteratorOutput> = s.object<GetShardIteratorOutput>(
  {
    shardIterator: s.optional(s.string()),
    _keysMap: {
      shardIterator: "ShardIterator",
    },
  },
  { additionalProperties: s.json() },
);
