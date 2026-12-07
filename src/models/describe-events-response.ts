import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type DescribeEventsResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** An array of events. Each element in the array represents one event. */
  events?: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsResponseSchema: Schema<DescribeEventsResponse> = s.object<DescribeEventsResponse>(
  {
    nextToken: s.optional(s.string()),
    events: s.optional(s.array(s.lazy(() => eventSchema))),
    _keysMap: {
      nextToken: "NextToken",
      events: "Events",
    },
  },
  { additionalProperties: s.json() },
);
