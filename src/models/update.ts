import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailureUpdateSchema,
  type ReturnValuesOnConditionCheckFailureUpdate,
} from "./return-values-on-condition-check-failure-update.js";

export type Update = {
  /**
   * The primary key of the item to be updated. Each element consists of an attribute name and a
   * value for that attribute.
   */
  key: Record<string, AttributeValue>;
  /**
   * An expression that defines one or more attributes to be updated, the action to be performed on
   * them, and new value(s) for them.
   */
  updateExpression: string;
  /**
   * Name of the table for the UpdateItem request. You can also provide the Amazon Resource Name
   * (ARN) of the table in this parameter.
   */
  tableName: string;
  /** A condition that must be satisfied in order for a conditional update to succeed. */
  conditionExpression?: string;
  /** One or more substitution tokens for attribute names in an expression. */
  expressionAttributeNames?: Record<string, string>;
  /** One or more values that can be substituted in an expression. */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /**
   * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Update condition
   * fails. For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSchema: Schema<Update> = s.object<Update>(
  {
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    updateExpression: s.string(),
    tableName: s.string(),
    conditionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailureUpdateSchema),
    ),
    _keysMap: {
      key: "Key",
      updateExpression: "UpdateExpression",
      tableName: "TableName",
      conditionExpression: "ConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
