import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the level of detail about either provisioned or on-demand throughput consumption that
 * is returned in the response. For more information, see TransactGetItems and TransactWriteItems.
 */
export const ReturnConsumedCapacityExecuteTransactionInput = {
  Indexes: "INDEXES",
  Total: "TOTAL",
  None: "NONE",
} as const;
export type ReturnConsumedCapacityExecuteTransactionInput =
  | (typeof ReturnConsumedCapacityExecuteTransactionInput)[keyof typeof ReturnConsumedCapacityExecuteTransactionInput]
  | (string & {});

export const returnConsumedCapacityExecuteTransactionInputSchema: EnumSchema<ReturnConsumedCapacityExecuteTransactionInput> =
  s.enumOf<ReturnConsumedCapacityExecuteTransactionInput>(ReturnConsumedCapacityExecuteTransactionInput);
