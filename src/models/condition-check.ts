import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApiSchema,
  type ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi,
} from "./return-values-on-condition-check-failure-amazon-dynamo-db-bulk-operation-api.js";

export type ConditionCheck = {
  /**
   * The primary key of the item to be checked. Each element consists of an attribute name and a
   * value for that attribute.
   */
  key: Record<string, AttributeValue>;
  /**
   * Name of the table for the check item request. You can also provide the Amazon Resource Name
   * (ARN) of the table in this parameter.
   */
  tableName: string;
  /**
   * A condition that must be satisfied in order for a conditional update to succeed. For more
   * information, see Condition expressions in the Amazon DynamoDB Developer Guide.
   */
  conditionExpression: string;
  /**
   * One or more substitution tokens for attribute names in an expression. For more information, see
   * Expression attribute names in the Amazon DynamoDB Developer Guide.
   */
  expressionAttributeNames?: Record<string, string>;
  /**
   * One or more values that can be substituted in an expression. For more information, see
   * Condition expressions in the Amazon DynamoDB Developer Guide.
   */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /**
   * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the ConditionCheck
   * condition fails. For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and
   * ALL_OLD.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionCheckSchema: Schema<ConditionCheck> = s.object<ConditionCheck>(
  {
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    tableName: s.string(),
    conditionExpression: s.string(),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApiSchema),
    ),
    _keysMap: {
      key: "Key",
      tableName: "TableName",
      conditionExpression: "ConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
