import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceNumberRange = {
  /**
   * The first sequence number for the stream records contained within a shard. String contains
   * numeric characters only.
   */
  startingSequenceNumber?: string;
  /**
   * The last sequence number for the stream records contained within a shard. String contains
   * numeric characters only.
   */
  endingSequenceNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceNumberRangeSchema: Schema<SequenceNumberRange> = s.object<SequenceNumberRange>(
  {
    startingSequenceNumber: s.optional(s.string()),
    endingSequenceNumber: s.optional(s.string()),
    _keysMap: {
      startingSequenceNumber: "StartingSequenceNumber",
      endingSequenceNumber: "EndingSequenceNumber",
    },
  },
  { additionalProperties: s.json() },
);
