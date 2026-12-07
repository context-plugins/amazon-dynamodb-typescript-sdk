import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the replication. */
export const DestinationStatusKinesisStreamingDestinationOutput = {
  Enabling: "ENABLING",
  Active: "ACTIVE",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  EnableFailed: "ENABLE_FAILED",
  Updating: "UPDATING",
} as const;
export type DestinationStatusKinesisStreamingDestinationOutput =
  | (typeof DestinationStatusKinesisStreamingDestinationOutput)[keyof typeof DestinationStatusKinesisStreamingDestinationOutput]
  | (string & {});

export const destinationStatusKinesisStreamingDestinationOutputSchema: EnumSchema<DestinationStatusKinesisStreamingDestinationOutput> =
  s.enumOf<DestinationStatusKinesisStreamingDestinationOutput>(
    DestinationStatusKinesisStreamingDestinationOutput,
  );
