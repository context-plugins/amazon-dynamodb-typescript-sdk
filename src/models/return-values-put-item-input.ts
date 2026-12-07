import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValues if you want to get the item attributes as they appeared before they were updated
 * with the PutItem request. For PutItem, the valid values are: NONE - If ReturnValues is not
 * specified, or if its value is NONE, then nothing is returned. (This setting is the default for
 * ReturnValues.) ALL_OLD - If PutItem overwrote an attribute name-value pair, then the content of
 * the old item is returned. The values returned are strongly consistent. There is no additional
 * cost associated with requesting a return value aside from the small network and processing
 * overhead of receiving a larger resp
 */
export const ReturnValuesPutItemInput = {
  None: "NONE",
  AllOld: "ALL_OLD",
  UpdatedOld: "UPDATED_OLD",
  AllNew: "ALL_NEW",
  UpdatedNew: "UPDATED_NEW",
} as const;
export type ReturnValuesPutItemInput =
  | (typeof ReturnValuesPutItemInput)[keyof typeof ReturnValuesPutItemInput]
  | (string & {});

export const returnValuesPutItemInputSchema: EnumSchema<ReturnValuesPutItemInput> =
  s.enumOf<ReturnValuesPutItemInput>(ReturnValuesPutItemInput);
