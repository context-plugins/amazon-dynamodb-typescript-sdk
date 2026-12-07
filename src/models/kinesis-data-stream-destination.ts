import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approximateCreationDateTimePrecisionSchema,
  type ApproximateCreationDateTimePrecision,
} from "./approximate-creation-date-time-precision.js";
import { destinationStatusSchema, type DestinationStatus } from "./destination-status.js";

export type KinesisDataStreamDestination = {
  /** The ARN for a specific Kinesis data stream. */
  streamArn?: string;
  /** The current status of replication. */
  destinationStatus?: DestinationStatus;
  /** The human-readable string that corresponds to the replica status. */
  destinationStatusDescription?: string;
  /**
   * The precision of the Kinesis data stream timestamp. The values are either MILLISECOND or
   * MICROSECOND.
   */
  approximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisDataStreamDestinationSchema: Schema<KinesisDataStreamDestination> =
  s.object<KinesisDataStreamDestination>(
    {
      streamArn: s.optional(s.string()),
      destinationStatus: s.optional(s.lazy(() => destinationStatusSchema)),
      destinationStatusDescription: s.optional(s.string()),
      approximateCreationDateTimePrecision: s.optional(
        s.lazy(() => approximateCreationDateTimePrecisionSchema),
      ),
      _keysMap: {
        streamArn: "StreamArn",
        destinationStatus: "DestinationStatus",
        destinationStatusDescription: "DestinationStatusDescription",
        approximateCreationDateTimePrecision: "ApproximateCreationDateTimePrecision",
      },
    },
    { additionalProperties: s.json() },
  );
