import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValues if you want to get the item attributes as they appear before or after they are
 * successfully updated. For UpdateItem, the valid values are: NONE - If ReturnValues is not
 * specified, or if its value is NONE, then nothing is returned. (This setting is the default for
 * ReturnValues.) ALL_OLD - Returns all of the attributes of the item, as they appeared before the
 * UpdateItem operation. UPDATED_OLD - Returns only the updated attributes, as they appeared before
 * the UpdateItem operation. ALL_NEW - Returns all of the attributes of the item, as they appear
 * after the UpdateItem operation.
 */
export const ReturnValuesUpdateItemInput = {
  None: "NONE",
  AllOld: "ALL_OLD",
  UpdatedOld: "UPDATED_OLD",
  AllNew: "ALL_NEW",
  UpdatedNew: "UPDATED_NEW",
} as const;
export type ReturnValuesUpdateItemInput =
  | (typeof ReturnValuesUpdateItemInput)[keyof typeof ReturnValuesUpdateItemInput]
  | (string & {});

export const returnValuesUpdateItemInputSchema: EnumSchema<ReturnValuesUpdateItemInput> =
  s.enumOf<ReturnValuesUpdateItemInput>(ReturnValuesUpdateItemInput);
