import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamViewTypeSchema, type StreamViewType } from "./stream-view-type.js";

export type StreamSpecification = {
  /** Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table. */
  streamEnabled: boolean;
  /**
   * When an item in the table is modified, StreamViewType determines what information is written to
   * the stream for this table. Valid values for StreamViewType are: KEYS_ONLY - Only the key
   * attributes of the modified item are written to the stream. NEW_IMAGE - The entire item, as it
   * appears after it was modified, is written to the stream. OLD_IMAGE - The entire item, as it
   * appeared before it was modified, is written to the stream. NEW_AND_OLD_IMAGES - Both the new
   * and the old item images of the item are written to the stream.
   */
  streamViewType?: StreamViewType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSpecificationSchema: Schema<StreamSpecification> = s.object<StreamSpecification>(
  {
    streamEnabled: s.boolean(),
    streamViewType: s.optional(s.lazy(() => streamViewTypeSchema)),
    _keysMap: {
      streamEnabled: "StreamEnabled",
      streamViewType: "StreamViewType",
    },
  },
  { additionalProperties: s.json() },
);
