import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ShardFilter = {
  /**
   * Contains the type of filter to be applied on the DescribeStream API. Currently, the only value
   * this parameter accepts is CHILD_SHARDS.
   */
  type?: Type;
  /**
   * Contains the shardId of the parent shard for which you are requesting child shards. Sample
   * request:
   */
  shardId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shardFilterSchema: Schema<ShardFilter> = s.object<ShardFilter>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    shardId: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      shardId: "ShardId",
    },
  },
  { additionalProperties: s.json() },
);
