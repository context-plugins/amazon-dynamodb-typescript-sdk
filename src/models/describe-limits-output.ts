import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLimitsOutput = {
  /**
   * The maximum total read capacity units that your account allows you to provision across all of
   * your tables in this Region.
   */
  accountMaxReadCapacityUnits?: number;
  /**
   * The maximum total write capacity units that your account allows you to provision across all of
   * your tables in this Region.
   */
  accountMaxWriteCapacityUnits?: number;
  /**
   * The maximum read capacity units that your account allows you to provision for a new table that
   * you are creating in this Region, including the read capacity units provisioned for its global
   * secondary indexes (GSIs).
   */
  tableMaxReadCapacityUnits?: number;
  /**
   * The maximum write capacity units that your account allows you to provision for a new table that
   * you are creating in this Region, including the write capacity units provisioned for its global
   * secondary indexes (GSIs).
   */
  tableMaxWriteCapacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLimitsOutputSchema: Schema<DescribeLimitsOutput> = s.object<DescribeLimitsOutput>(
  {
    accountMaxReadCapacityUnits: s.optional(s.int()),
    accountMaxWriteCapacityUnits: s.optional(s.int()),
    tableMaxReadCapacityUnits: s.optional(s.int()),
    tableMaxWriteCapacityUnits: s.optional(s.int()),
    _keysMap: {
      accountMaxReadCapacityUnits: "AccountMaxReadCapacityUnits",
      accountMaxWriteCapacityUnits: "AccountMaxWriteCapacityUnits",
      tableMaxReadCapacityUnits: "TableMaxReadCapacityUnits",
      tableMaxWriteCapacityUnits: "TableMaxWriteCapacityUnits",
    },
  },
  { additionalProperties: s.json() },
);
