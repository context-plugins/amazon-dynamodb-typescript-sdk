import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of replication. */
export const DestinationStatus = {
  Enabling: "ENABLING",
  Active: "ACTIVE",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  EnableFailed: "ENABLE_FAILED",
  Updating: "UPDATING",
} as const;
export type DestinationStatus = (typeof DestinationStatus)[keyof typeof DestinationStatus] | (string & {});

export const destinationStatusSchema: EnumSchema<DestinationStatus> =
  s.enumOf<DestinationStatus>(DestinationStatus);
