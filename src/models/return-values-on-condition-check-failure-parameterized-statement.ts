import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional parameter that returns the item attributes for a PartiQL ParameterizedStatement
 * operation that failed a condition check. There is no additional cost associated with requesting a
 * return value aside from the small network and processing overhead of receiving a larger response.
 * No read capacity units are consumed.
 */
export const ReturnValuesOnConditionCheckFailureParameterizedStatement = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureParameterizedStatement =
  | (typeof ReturnValuesOnConditionCheckFailureParameterizedStatement)[keyof typeof ReturnValuesOnConditionCheckFailureParameterizedStatement]
  | (string & {});

export const returnValuesOnConditionCheckFailureParameterizedStatementSchema: EnumSchema<ReturnValuesOnConditionCheckFailureParameterizedStatement> =
  s.enumOf<ReturnValuesOnConditionCheckFailureParameterizedStatement>(
    ReturnValuesOnConditionCheckFailureParameterizedStatement,
  );
