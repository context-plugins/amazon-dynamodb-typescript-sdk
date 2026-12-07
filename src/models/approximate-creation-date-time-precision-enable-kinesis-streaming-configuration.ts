import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Toggle for the precision of Kinesis data stream timestamp. The values are either MILLISECOND or
 * MICROSECOND.
 */
export const ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration = {
  Millisecond: "MILLISECOND",
  Microsecond: "MICROSECOND",
} as const;
export type ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration =
  | (typeof ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration)[keyof typeof ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration]
  | (string & {});

export const approximateCreationDateTimePrecisionEnableKinesisStreamingConfigurationSchema: EnumSchema<ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration> =
  s.enumOf<ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration>(
    ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration,
  );
