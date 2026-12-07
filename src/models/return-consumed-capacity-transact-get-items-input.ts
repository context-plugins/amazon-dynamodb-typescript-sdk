import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A value of TOTAL causes consumed capacity information to be returned, and a value of NONE
 * prevents that information from being returned. No other value is valid.
 */
export const ReturnConsumedCapacityTransactGetItemsInput = {
  Indexes: "INDEXES",
  Total: "TOTAL",
  None: "NONE",
} as const;
export type ReturnConsumedCapacityTransactGetItemsInput =
  | (typeof ReturnConsumedCapacityTransactGetItemsInput)[keyof typeof ReturnConsumedCapacityTransactGetItemsInput]
  | (string & {});

export const returnConsumedCapacityTransactGetItemsInputSchema: EnumSchema<ReturnConsumedCapacityTransactGetItemsInput> =
  s.enumOf<ReturnConsumedCapacityTransactGetItemsInput>(ReturnConsumedCapacityTransactGetItemsInput);
