import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailureDeleteSchema,
  type ReturnValuesOnConditionCheckFailureDelete,
} from "./return-values-on-condition-check-failure-delete.js";

export type Delete = {
  /**
   * The primary key of the item to be deleted. Each element consists of an attribute name and a
   * value for that attribute.
   */
  key: Record<string, AttributeValue>;
  /**
   * Name of the table in which the item to be deleted resides. You can also provide the Amazon
   * Resource Name (ARN) of the table in this parameter.
   */
  tableName: string;
  /** A condition that must be satisfied in order for a conditional delete to succeed. */
  conditionExpression?: string;
  /** One or more substitution tokens for attribute names in an expression. */
  expressionAttributeNames?: Record<string, string>;
  /** One or more values that can be substituted in an expression. */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /**
   * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Delete condition
   * fails. For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureDelete;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSchema: Schema<Delete> = s.object<Delete>(
  {
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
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
      s.lazy(() => returnValuesOnConditionCheckFailureDeleteSchema),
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
