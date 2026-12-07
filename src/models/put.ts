import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailurePutSchema,
  type ReturnValuesOnConditionCheckFailurePut,
} from "./return-values-on-condition-check-failure-put.js";

export type Put = {
  /**
   * A map of attribute name to attribute values, representing the primary key of the item to be
   * written by PutItem. All of the table's primary key attributes must be specified, and their data
   * types must match those of the table's key schema. If any attributes are present in the item
   * that are part of an index key schema for the table, their types must match the index key
   * schema.
   */
  item: Record<string, AttributeValue>;
  /**
   * Name of the table in which to write the item. You can also provide the Amazon Resource Name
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
   * Use ReturnValuesOnConditionCheckFailure to get the item attributes if the Put condition fails.
   * For ReturnValuesOnConditionCheckFailure, the valid values are: NONE and ALL_OLD.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailurePut;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSchema: Schema<Put> = s.object<Put>(
  {
    item: s.record(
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
      s.lazy(() => returnValuesOnConditionCheckFailurePutSchema),
    ),
    _keysMap: {
      item: "Item",
      tableName: "TableName",
      conditionExpression: "ConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
