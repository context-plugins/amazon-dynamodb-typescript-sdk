import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  streamViewTypeStreamRecordSchema,
  type StreamViewTypeStreamRecord,
} from "./stream-view-type-stream-record.js";

export type StreamRecord = {
  /**
   * The approximate date and time when the stream record was created, in UNIX epoch time format and
   * rounded down to the closest second. Some tools and SDKs may convert this value to a different
   * format, such as ISO 8601.
   */
  approximateCreationDateTime?: Date;
  /** The primary key attribute(s) for the DynamoDB item that was modified. */
  keys?: Record<string, AttributeValue>;
  /** The item in the DynamoDB table as it appeared after it was modified. */
  newImage?: Record<string, AttributeValue>;
  /** The item in the DynamoDB table as it appeared before it was modified. */
  oldImage?: Record<string, AttributeValue>;
  /** The sequence number of the stream record. */
  sequenceNumber?: string;
  /** The size of the stream record, in bytes. */
  sizeBytes?: number;
  /**
   * The type of data from the modified DynamoDB item that was captured in this stream record:
   * KEYS_ONLY - only the key attributes of the modified item. NEW_IMAGE - the entire item, as it
   * appeared after it was modified. OLD_IMAGE - the entire item, as it appeared before it was
   * modified. NEW_AND_OLD_IMAGES - both the new and the old item images of the item.
   */
  streamViewType?: StreamViewTypeStreamRecord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamRecordSchema: Schema<StreamRecord> = s.object<StreamRecord>(
  {
    approximateCreationDateTime: s.optional(s.dateTime()),
    keys: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    newImage: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    oldImage: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    sequenceNumber: s.optional(s.string()),
    sizeBytes: s.optional(s.int()),
    streamViewType: s.optional(s.lazy(() => streamViewTypeStreamRecordSchema)),
    _keysMap: {
      approximateCreationDateTime: "ApproximateCreationDateTime",
      keys: "Keys",
      newImage: "NewImage",
      oldImage: "OldImage",
      sequenceNumber: "SequenceNumber",
      sizeBytes: "SizeBytes",
      streamViewType: "StreamViewType",
    },
  },
  { additionalProperties: s.json() },
);
