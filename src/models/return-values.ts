import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValues if you want to get the item attributes as they appeared before they were
 * deleted. For DeleteItem, the valid values are: NONE - If ReturnValues is not specified, or if its
 * value is NONE, then nothing is returned. (This setting is the default for ReturnValues.) ALL_OLD
 * - The content of the old item is returned. There is no additional cost associated with requesting
 * a return value aside from the small network and processing overhead of receiving a larger
 * response. No read capacity units are consumed. The ReturnValues parameter is used by several
 * DynamoDB operations; however, Dele
 */
export const ReturnValues = {
  None: "NONE",
  AllOld: "ALL_OLD",
  UpdatedOld: "UPDATED_OLD",
  AllNew: "ALL_NEW",
  UpdatedNew: "UPDATED_NEW",
} as const;
export type ReturnValues = (typeof ReturnValues)[keyof typeof ReturnValues] | (string & {});

export const returnValuesSchema: EnumSchema<ReturnValues> = s.enumOf<ReturnValues>(ReturnValues);
