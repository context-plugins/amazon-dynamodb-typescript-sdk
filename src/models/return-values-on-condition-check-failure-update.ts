import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Update condition fails.
 * For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
 */
export const ReturnValuesOnConditionCheckFailureUpdate = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureUpdate =
  | (typeof ReturnValuesOnConditionCheckFailureUpdate)[keyof typeof ReturnValuesOnConditionCheckFailureUpdate]
  | (string & {});

export const returnValuesOnConditionCheckFailureUpdateSchema: EnumSchema<ReturnValuesOnConditionCheckFailureUpdate> =
  s.enumOf<ReturnValuesOnConditionCheckFailureUpdate>(ReturnValuesOnConditionCheckFailureUpdate);
