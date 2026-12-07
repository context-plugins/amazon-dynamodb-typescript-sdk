import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type GetRecordsOutput = {
  /** The stream records from the shard, which were retrieved using the shard iterator. */
  records?: RecordModel[];
  /**
   * The next position in the shard from which to start sequentially reading stream records. If set
   * to null, the shard has been closed and the requested iterator will not return any more data.
   */
  nextShardIterator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecordsOutputSchema: Schema<GetRecordsOutput> = s.object<GetRecordsOutput>(
  {
    records: s.optional(s.array(s.lazy(() => recordModelSchema))),
    nextShardIterator: s.optional(s.string()),
    _keysMap: {
      records: "Records",
      nextShardIterator: "NextShardIterator",
    },
  },
  { additionalProperties: s.json() },
);
