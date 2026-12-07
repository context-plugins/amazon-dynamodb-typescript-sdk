import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Delete condition fails.
 * For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
 */
export const ReturnValuesOnConditionCheckFailureDelete = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureDelete =
  | (typeof ReturnValuesOnConditionCheckFailureDelete)[keyof typeof ReturnValuesOnConditionCheckFailureDelete]
  | (string & {});

export const returnValuesOnConditionCheckFailureDeleteSchema: EnumSchema<ReturnValuesOnConditionCheckFailureDelete> =
  s.enumOf<ReturnValuesOnConditionCheckFailureDelete>(ReturnValuesOnConditionCheckFailureDelete);
