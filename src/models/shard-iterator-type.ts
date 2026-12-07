import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how the shard iterator is used to start reading stream records from the shard:
 * AT_SEQUENCE_NUMBER - Start reading exactly from the position denoted by a specific sequence
 * number. AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific
 * sequence number. TRIM_HORIZON - Start reading at the last (untrimmed) stream record, which is the
 * oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data retention.
 * Stream records whose age exceeds this limit are subject to removal (trimming) from the stream.
 * LATEST - Start reading just after the m
 */
export const ShardIteratorType = {
  TrimHorizon: "TRIM_HORIZON",
  Latest: "LATEST",
  AtSequenceNumber: "AT_SEQUENCE_NUMBER",
  AfterSequenceNumber: "AFTER_SEQUENCE_NUMBER",
  AtTimestamp: "AT_TIMESTAMP",
} as const;
export type ShardIteratorType = (typeof ShardIteratorType)[keyof typeof ShardIteratorType] | (string & {});

export const shardIteratorTypeSchema: EnumSchema<ShardIteratorType> =
  s.enumOf<ShardIteratorType>(ShardIteratorType);
