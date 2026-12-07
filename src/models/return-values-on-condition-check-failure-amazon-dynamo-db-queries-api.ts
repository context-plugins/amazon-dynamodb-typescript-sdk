import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional parameter that returns the item attributes for an ExecuteStatement operation that
 * failed a condition check. There is no additional cost associated with requesting a return value
 * aside from the small network and processing overhead of receiving a larger response. No read
 * capacity units are consumed.
 */
export const ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi =
  | (typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi)[keyof typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi]
  | (string & {});

export const returnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApiSchema: EnumSchema<ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi> =
  s.enumOf<ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi>(
    ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi,
  );
