import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approximateCreationDateTimePrecisionUpdateKinesisStreamingConfigurationSchema,
  type ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration,
} from "./approximate-creation-date-time-precision-update-kinesis-streaming-configuration.js";

export type UpdateKinesisStreamingConfiguration = {
  /** Enables updating the precision of Kinesis data stream timestamp. */
  approximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKinesisStreamingConfigurationSchema: Schema<UpdateKinesisStreamingConfiguration> =
  s.object<UpdateKinesisStreamingConfiguration>(
    {
      approximateCreationDateTimePrecision: s.optional(
        s.lazy(() => approximateCreationDateTimePrecisionUpdateKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        approximateCreationDateTimePrecision: "ApproximateCreationDateTimePrecision",
      },
    },
    { additionalProperties: s.json() },
  );
