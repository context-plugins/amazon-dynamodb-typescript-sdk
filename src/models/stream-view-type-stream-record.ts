import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data from the modified DynamoDB item that was captured in this stream record:
 * KEYS_ONLY - only the key attributes of the modified item. NEW_IMAGE - the entire item, as it
 * appeared after it was modified. OLD_IMAGE - the entire item, as it appeared before it was
 * modified. NEW_AND_OLD_IMAGES - both the new and the old item images of the item.
 */
export const StreamViewTypeStreamRecord = {
  NewImage: "NEW_IMAGE",
  OldImage: "OLD_IMAGE",
  NewAndOldImages: "NEW_AND_OLD_IMAGES",
  KeysOnly: "KEYS_ONLY",
} as const;
export type StreamViewTypeStreamRecord =
  | (typeof StreamViewTypeStreamRecord)[keyof typeof StreamViewTypeStreamRecord]
  | (string & {});

export const streamViewTypeStreamRecordSchema: EnumSchema<StreamViewTypeStreamRecord> =
  s.enumOf<StreamViewTypeStreamRecord>(StreamViewTypeStreamRecord);
