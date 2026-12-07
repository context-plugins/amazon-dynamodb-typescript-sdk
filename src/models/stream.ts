import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Stream = {
  /** The Amazon Resource Name (ARN) for the stream. */
  streamArn?: string;
  /** The DynamoDB table with which the stream is associated. */
  tableName?: string;
  /**
   * A timestamp, in ISO 8601 format, for this stream. Note that LatestStreamLabel is not a unique
   * identifier for the stream, because it is possible that a stream from another table might have
   * the same timestamp. However, the combination of the following three elements is guaranteed to
   * be unique: the Amazon Web Services customer ID. the table name the StreamLabel
   */
  streamLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSchema: Schema<Stream> = s.object<Stream>(
  {
    streamArn: s.optional(s.string()),
    tableName: s.optional(s.string()),
    streamLabel: s.optional(s.string()),
    _keysMap: {
      streamArn: "StreamArn",
      tableName: "TableName",
      streamLabel: "StreamLabel",
    },
  },
  { additionalProperties: s.json() },
);
