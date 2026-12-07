import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the attempt to update the Kinesis streaming destination output. */
export const DestinationStatusUpdateKinesisStreamingDestinationOutput = {
  Enabling: "ENABLING",
  Active: "ACTIVE",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  EnableFailed: "ENABLE_FAILED",
  Updating: "UPDATING",
} as const;
export type DestinationStatusUpdateKinesisStreamingDestinationOutput =
  | (typeof DestinationStatusUpdateKinesisStreamingDestinationOutput)[keyof typeof DestinationStatusUpdateKinesisStreamingDestinationOutput]
  | (string & {});

export const destinationStatusUpdateKinesisStreamingDestinationOutputSchema: EnumSchema<DestinationStatusUpdateKinesisStreamingDestinationOutput> =
  s.enumOf<DestinationStatusUpdateKinesisStreamingDestinationOutput>(
    DestinationStatusUpdateKinesisStreamingDestinationOutput,
  );
