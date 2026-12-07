import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The TTL status for the table. */
export const TimeToLiveStatus = {
  Enabling: "ENABLING",
  Disabling: "DISABLING",
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TimeToLiveStatus = (typeof TimeToLiveStatus)[keyof typeof TimeToLiveStatus] | (string & {});

export const timeToLiveStatusSchema: EnumSchema<TimeToLiveStatus> =
  s.enumOf<TimeToLiveStatus>(TimeToLiveStatus);
