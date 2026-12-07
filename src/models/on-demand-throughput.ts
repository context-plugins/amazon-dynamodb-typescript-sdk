import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OnDemandThroughput = {
  /**
   * Maximum number of read request units for the specified table. To specify a maximum
   * OnDemandThroughput on your table, set the value of MaxReadRequestUnits as greater than or equal
   * to 1. To remove the maximum OnDemandThroughput that is currently set on your table, set the
   * value of MaxReadRequestUnits to -1.
   */
  maxReadRequestUnits?: number;
  /**
   * Maximum number of write request units for the specified table. To specify a maximum
   * OnDemandThroughput on your table, set the value of MaxWriteRequestUnits as greater than or
   * equal to 1. To remove the maximum OnDemandThroughput that is currently set on your table, set
   * the value of MaxWriteRequestUnits to -1.
   */
  maxWriteRequestUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandThroughputSchema: Schema<OnDemandThroughput> = s.object<OnDemandThroughput>(
  {
    maxReadRequestUnits: s.optional(s.int()),
    maxWriteRequestUnits: s.optional(s.int()),
    _keysMap: {
      maxReadRequestUnits: "MaxReadRequestUnits",
      maxWriteRequestUnits: "MaxWriteRequestUnits",
    },
  },
  { additionalProperties: s.json() },
);
