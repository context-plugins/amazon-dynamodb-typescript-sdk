import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The precision of the Kinesis data stream timestamp. The values are either MILLISECOND or
 * MICROSECOND.
 */
export const ApproximateCreationDateTimePrecision = {
  Millisecond: "MILLISECOND",
  Microsecond: "MICROSECOND",
} as const;
export type ApproximateCreationDateTimePrecision =
  | (typeof ApproximateCreationDateTimePrecision)[keyof typeof ApproximateCreationDateTimePrecision]
  | (string & {});

export const approximateCreationDateTimePrecisionSchema: EnumSchema<ApproximateCreationDateTimePrecision> =
  s.enumOf<ApproximateCreationDateTimePrecision>(ApproximateCreationDateTimePrecision);
