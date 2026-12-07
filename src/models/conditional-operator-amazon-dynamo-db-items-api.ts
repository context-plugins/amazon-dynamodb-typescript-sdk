import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This is a legacy parameter. Use ConditionExpression instead. For more information, see
 * ConditionalOperator in the Amazon DynamoDB Developer Guide.
 */
export const ConditionalOperatorAmazonDynamoDbItemsApi = {
  And: "AND",
  Or: "OR",
} as const;
export type ConditionalOperatorAmazonDynamoDbItemsApi =
  | (typeof ConditionalOperatorAmazonDynamoDbItemsApi)[keyof typeof ConditionalOperatorAmazonDynamoDbItemsApi]
  | (string & {});

export const conditionalOperatorAmazonDynamoDbItemsApiSchema: EnumSchema<ConditionalOperatorAmazonDynamoDbItemsApi> =
  s.enumOf<ConditionalOperatorAmazonDynamoDbItemsApi>(ConditionalOperatorAmazonDynamoDbItemsApi);
