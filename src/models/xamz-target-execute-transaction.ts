import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExecuteTransaction = {
  DynamoDb20120810ExecuteTransaction: "DynamoDB_20120810.ExecuteTransaction",
} as const;
export type XAmzTargetExecuteTransaction =
  | (typeof XAmzTargetExecuteTransaction)[keyof typeof XAmzTargetExecuteTransaction]
  | (string & {});

export const xAmzTargetExecuteTransactionSchema: EnumSchema<XAmzTargetExecuteTransaction> =
  s.enumOf<XAmzTargetExecuteTransaction>(XAmzTargetExecuteTransaction);
