import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the ConditionCheck
 * condition fails. For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
 */
export const ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi = {
  AllOld: "ALL_OLD",
  None: "NONE",
} as const;
export type ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi =
  | (typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi)[keyof typeof ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi]
  | (string & {});

export const returnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApiSchema: EnumSchema<ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi> =
  s.enumOf<ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi>(
    ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi,
  );
