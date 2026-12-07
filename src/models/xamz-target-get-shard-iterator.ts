import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetShardIterator = {
  DynamoDbStreams20120810GetShardIterator: "DynamoDBStreams_20120810.GetShardIterator",
} as const;
export type XAmzTargetGetShardIterator =
  | (typeof XAmzTargetGetShardIterator)[keyof typeof XAmzTargetGetShardIterator]
  | (string & {});

export const xAmzTargetGetShardIteratorSchema: EnumSchema<XAmzTargetGetShardIterator> =
  s.enumOf<XAmzTargetGetShardIterator>(XAmzTargetGetShardIterator);
