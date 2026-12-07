import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Put condition fails.
 * For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
 */
export const ReturnValuesOnConditionCheckFailurePut = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailurePut =
  | (typeof ReturnValuesOnConditionCheckFailurePut)[keyof typeof ReturnValuesOnConditionCheckFailurePut]
  | (string & {});

export const returnValuesOnConditionCheckFailurePutSchema: EnumSchema<ReturnValuesOnConditionCheckFailurePut> =
  s.enumOf<ReturnValuesOnConditionCheckFailurePut>(ReturnValuesOnConditionCheckFailurePut);
