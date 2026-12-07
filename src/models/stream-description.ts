import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { shardSchema, type Shard } from "./shard.js";
import { streamStatusSchema, type StreamStatus } from "./stream-status.js";
import {
  streamViewTypeAmazonDynamoDbOperationsApiSchema,
  type StreamViewTypeAmazonDynamoDbOperationsApi,
} from "./stream-view-type-amazon-dynamo-db-operations-api.js";

export type StreamDescription = {
  /** The Amazon Resource Name (ARN) for the stream. */
  streamArn?: string;
  /**
   * A timestamp, in ISO 8601 format, for this stream. Note that LatestStreamLabel is not a unique
   * identifier for the stream, because it is possible that a stream from another table might have
   * the same timestamp. However, the combination of the following three elements is guaranteed to
   * be unique: the Amazon Web Services customer ID. the table name the StreamLabel
   */
  streamLabel?: string;
  /**
   * Indicates the current status of the stream: ENABLING - Streams is currently being enabled on
   * the DynamoDB table. ENABLED - the stream is enabled. DISABLING - Streams is currently being
   * disabled on the DynamoDB table. DISABLED - the stream is disabled.
   */
  streamStatus?: StreamStatus;
  /**
   * Indicates the format of the records within this stream: KEYS_ONLY - only the key attributes of
   * items that were modified in the DynamoDB table. NEW_IMAGE - entire items from the table, as
   * they appeared after they were modified. OLD_IMAGE - entire items from the table, as they
   * appeared before they were modified. NEW_AND_OLD_IMAGES - both the new and the old images of the
   * items from the table.
   */
  streamViewType?: StreamViewTypeAmazonDynamoDbOperationsApi;
  /** The date and time when the request to create this stream was issued. */
  creationRequestDateTime?: Date;
  /** The DynamoDB table with which the stream is associated. */
  tableName?: string;
  /** The key attribute(s) of the stream's DynamoDB table. */
  keySchema?: KeySchemaElement[];
  /** The shards that comprise the stream. */
  shards?: Shard[];
  /**
   * The shard ID of the item where the operation stopped, inclusive of the previous result set. Use
   * this value to start a new operation, excluding this value in the new request. If
   * LastEvaluatedShardId is empty, then the "last page" of results has been processed and there is
   * currently no more data to be retrieved. If LastEvaluatedShardId is not empty, it does not
   * necessarily mean that there is more data in the result set. The only way to know when you have
   * reached the end of the result set is when LastEvaluatedShardId is empty.
   */
  lastEvaluatedShardId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamDescriptionSchema: Schema<StreamDescription> = s.object<StreamDescription>(
  {
    streamArn: s.optional(s.string()),
    streamLabel: s.optional(s.string()),
    streamStatus: s.optional(s.lazy(() => streamStatusSchema)),
    streamViewType: s.optional(s.lazy(() => streamViewTypeAmazonDynamoDbOperationsApiSchema)),
    creationRequestDateTime: s.optional(s.dateTime()),
    tableName: s.optional(s.string()),
    keySchema: s.optional(s.array(s.lazy(() => keySchemaElementSchema))),
    shards: s.optional(s.array(s.lazy(() => shardSchema))),
    lastEvaluatedShardId: s.optional(s.string()),
    _keysMap: {
      streamArn: "StreamArn",
      streamLabel: "StreamLabel",
      streamStatus: "StreamStatus",
      streamViewType: "StreamViewType",
      creationRequestDateTime: "CreationRequestDateTime",
      tableName: "TableName",
      keySchema: "KeySchema",
      shards: "Shards",
      lastEvaluatedShardId: "LastEvaluatedShardId",
    },
  },
  { additionalProperties: s.json() },
);
