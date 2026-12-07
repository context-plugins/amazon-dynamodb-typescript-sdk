import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReturnConsumedCapacityTransactWriteItemsInput = {
  Indexes: "INDEXES",
  Total: "TOTAL",
  None: "NONE",
} as const;
export type ReturnConsumedCapacityTransactWriteItemsInput =
  | (typeof ReturnConsumedCapacityTransactWriteItemsInput)[keyof typeof ReturnConsumedCapacityTransactWriteItemsInput]
  | (string & {});

export const returnConsumedCapacityTransactWriteItemsInputSchema: EnumSchema<ReturnConsumedCapacityTransactWriteItemsInput> =
  s.enumOf<ReturnConsumedCapacityTransactWriteItemsInput>(ReturnConsumedCapacityTransactWriteItemsInput);
