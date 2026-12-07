import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeEventSchema, type SourceTypeEvent } from "./source-type-event.js";

export type Event = {
  /**
   * The source of the event. For example, if the event occurred at the node level, the source would
   * be the node ID.
   */
  sourceName?: string;
  /** Specifies the origin of this event - a cluster, a parameter group, a node ID, etc. */
  sourceType?: SourceTypeEvent;
  /** A user-defined message associated with the event. */
  message?: string;
  /** The date and time when the event occurred. */
  date?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    sourceName: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeEventSchema)),
    message: s.optional(s.string()),
    date: s.optional(s.dateTime()),
    _keysMap: {
      sourceName: "SourceName",
      sourceType: "SourceType",
      message: "Message",
      date: "Date",
    },
  },
  { additionalProperties: s.json() },
);
