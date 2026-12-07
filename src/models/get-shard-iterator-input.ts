import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shardIteratorTypeSchema, type ShardIteratorType } from "./shard-iterator-type.js";

export type GetShardIteratorInput = {
  /** The Amazon Resource Name (ARN) for the stream. */
  streamArn: string;
  /** The identifier of the shard. The iterator will be returned for this shard ID. */
  shardId: string;
  /**
   * Determines how the shard iterator is used to start reading stream records from the shard:
   * AT_SEQUENCE_NUMBER - Start reading exactly from the position denoted by a specific sequence
   * number. AFTER_SEQUENCE_NUMBER - Start reading right after the position denoted by a specific
   * sequence number. TRIM_HORIZON - Start reading at the last (untrimmed) stream record, which is
   * the oldest record in the shard. In DynamoDB Streams, there is a 24 hour limit on data
   * retention. Stream records whose age exceeds this limit are subject to removal (trimming) from
   * the stream. LATEST - Start reading just after the m
   */
  shardIteratorType: ShardIteratorType;
  /** The sequence number of a stream record in the shard from which to start reading. */
  sequenceNumber?: string;
  /**
   * The timestamp of the stream record from which to start reading. Used with shard iterator type
   * AT_TIMESTAMP. A timestamp is the Unix epoch date with precision in milliseconds. For example,
   * 1791316726.480. The iterator points to the first stream record whose
   * ApproximateCreationDateTime is at or after the specified timestamp. If no record with that
   * exact timestamp exists, the iterator points to the next (later) record. If the timestamp is
   * older than the current trim horizon, the iterator points to the oldest untrimmed stream record
   * (TRIM_HORIZON). If the timestamp is in the future, the request re
   */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getShardIteratorInputSchema: Schema<GetShardIteratorInput> = s.object<GetShardIteratorInput>(
  {
    streamArn: s.string(),
    shardId: s.string(),
    shardIteratorType: shardIteratorTypeSchema,
    sequenceNumber: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      streamArn: "StreamArn",
      shardId: "ShardId",
      shardIteratorType: "ShardIteratorType",
      sequenceNumber: "SequenceNumber",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
