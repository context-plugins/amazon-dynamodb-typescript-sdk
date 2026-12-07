import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventNameSchema, type EventName } from "./event-name.js";
import { identitySchema, type Identity } from "./identity.js";
import { streamRecordSchema, type StreamRecord } from "./stream-record.js";

export type RecordModel = {
  /** A globally unique identifier for the event that was recorded in this stream record. */
  eventId?: string;
  /**
   * The type of data modification that was performed on the DynamoDB table: INSERT - a new item was
   * added to the table. MODIFY - one or more of an existing item's attributes were modified. REMOVE
   * - the item was deleted from the table
   */
  eventName?: EventName;
  /**
   * The version number of the stream record format. This number is updated whenever the structure
   * of Record is modified. Client applications must not assume that eventVersion will remain at a
   * particular value, as this number is subject to change at any time. In general, eventVersion
   * will only increase as the low-level DynamoDB Streams API evolves.
   */
  eventVersion?: string;
  /**
   * The Amazon Web Services service from which the stream record originated. For DynamoDB Streams,
   * this is aws:dynamodb.
   */
  eventSource?: string;
  /** The region in which the GetRecords request was received. */
  awsRegion?: string;
  dynamodb?: StreamRecord;
  userIdentity?: Identity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    eventId: s.optional(s.string()),
    eventName: s.optional(s.lazy(() => eventNameSchema)),
    eventVersion: s.optional(s.string()),
    eventSource: s.optional(s.string()),
    awsRegion: s.optional(s.string()),
    dynamodb: s.optional(s.lazy(() => streamRecordSchema)),
    userIdentity: s.optional(s.lazy(() => identitySchema)),
    _keysMap: {
      eventId: "eventID",
    },
  },
  { additionalProperties: s.json() },
);
