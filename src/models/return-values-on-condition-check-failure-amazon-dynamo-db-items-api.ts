import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional parameter that returns the item attributes for a DeleteItem operation that failed a
 * condition check. There is no additional cost associated with requesting a return value aside from
 * the small network and processing overhead of receiving a larger response. No read capacity units
 * are consumed.
 */
export const ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi =
  | (typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi)[keyof typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi]
  | (string & {});

export const returnValuesOnConditionCheckFailureAmazonDynamoDbItemsApiSchema: EnumSchema<ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi> =
  s.enumOf<ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi>(
    ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi,
  );
