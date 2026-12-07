import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enables updating the precision of Kinesis data stream timestamp. */
export const ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration = {
  Millisecond: "MILLISECOND",
  Microsecond: "MICROSECOND",
} as const;
export type ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration =
  | (typeof ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration)[keyof typeof ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration]
  | (string & {});

export const approximateCreationDateTimePrecisionUpdateKinesisStreamingConfigurationSchema: EnumSchema<ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration> =
  s.enumOf<ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration>(
    ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration,
  );
