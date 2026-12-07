import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeToLiveStatusSchema, type TimeToLiveStatus } from "./time-to-live-status.js";

export type TimeToLiveDescription = {
  /** The TTL status for the table. */
  timeToLiveStatus?: TimeToLiveStatus;
  /** The name of the TTL attribute for items in the table. */
  attributeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeToLiveDescriptionSchema: Schema<TimeToLiveDescription> = s.object<TimeToLiveDescription>(
  {
    timeToLiveStatus: s.optional(s.lazy(() => timeToLiveStatusSchema)),
    attributeName: s.optional(s.string()),
    _keysMap: {
      timeToLiveStatus: "TimeToLiveStatus",
      attributeName: "AttributeName",
    },
  },
  { additionalProperties: s.json() },
);
