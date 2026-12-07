import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approximateCreationDateTimePrecisionEnableKinesisStreamingConfigurationSchema,
  type ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration,
} from "./approximate-creation-date-time-precision-enable-kinesis-streaming-configuration.js";

export type EnableKinesisStreamingConfiguration = {
  /**
   * Toggle for the precision of Kinesis data stream timestamp. The values are either MILLISECOND or
   * MICROSECOND.
   */
  approximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableKinesisStreamingConfigurationSchema: Schema<EnableKinesisStreamingConfiguration> =
  s.object<EnableKinesisStreamingConfiguration>(
    {
      approximateCreationDateTimePrecision: s.optional(
        s.lazy(() => approximateCreationDateTimePrecisionEnableKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        approximateCreationDateTimePrecision: "ApproximateCreationDateTimePrecision",
      },
    },
    { additionalProperties: s.json() },
  );
