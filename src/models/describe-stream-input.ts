import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardFilterSchema, type ShardFilter } from "./shard-filter.js";

export type DescribeStreamInput = {
  /** The Amazon Resource Name (ARN) for the stream. */
  streamArn: string;
  /** The maximum number of shard objects to return. The upper limit is 100. */
  limit?: number;
  /**
   * The shard ID of the first item that this operation will evaluate. Use the value that was
   * returned for LastEvaluatedShardId in the previous operation.
   */
  exclusiveStartShardId?: string;
  shardFilter?: ShardFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStreamInputSchema: Schema<DescribeStreamInput> = s.object<DescribeStreamInput>(
  {
    streamArn: s.string(),
    limit: s.optional(s.int()),
    exclusiveStartShardId: s.optional(s.string()),
    shardFilter: s.optional(s.lazy(() => shardFilterSchema)),
    _keysMap: {
      streamArn: "StreamArn",
      limit: "Limit",
      exclusiveStartShardId: "ExclusiveStartShardId",
      shardFilter: "ShardFilter",
    },
  },
  { additionalProperties: s.json() },
);
