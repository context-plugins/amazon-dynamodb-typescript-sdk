import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceNumberRangeSchema, type SequenceNumberRange } from "./sequence-number-range.js";

export type Shard = {
  /** The system-generated identifier for this shard. */
  shardId?: string;
  sequenceNumberRange?: SequenceNumberRange;
  /** The shard ID of the current shard's parent. */
  parentShardId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shardSchema: Schema<Shard> = s.object<Shard>(
  {
    shardId: s.optional(s.string()),
    sequenceNumberRange: s.optional(s.lazy(() => sequenceNumberRangeSchema)),
    parentShardId: s.optional(s.string()),
    _keysMap: {
      shardId: "ShardId",
      sequenceNumberRange: "SequenceNumberRange",
      parentShardId: "ParentShardId",
    },
  },
  { additionalProperties: s.json() },
);
