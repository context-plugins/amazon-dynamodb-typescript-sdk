import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueUpdateSchema, type AttributeValueUpdate } from "./attribute-value-update.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  conditionalOperatorAmazonDynamoDbItemsApiSchema,
  type ConditionalOperatorAmazonDynamoDbItemsApi,
} from "./conditional-operator-amazon-dynamo-db-items-api.js";
import { expectedAttributeValueSchema, type ExpectedAttributeValue } from "./expected-attribute-value.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";
import {
  returnItemCollectionMetricsSchema,
  type ReturnItemCollectionMetrics,
} from "./return-item-collection-metrics.js";
import {
  returnValuesOnConditionCheckFailureUpdateItemInputSchema,
  type ReturnValuesOnConditionCheckFailureUpdateItemInput,
} from "./return-values-on-condition-check-failure-update-item-input.js";
import {
  returnValuesUpdateItemInputSchema,
  type ReturnValuesUpdateItemInput,
} from "./return-values-update-item-input.js";

export type UpdateItemInput = {
  /**
   * The name of the table containing the item to update. You can also provide the Amazon Resource
   * Name (ARN) of the table in this parameter.
   */
  tableName: string;
  /**
   * The primary key of the item to be updated. Each element consists of an attribute name and a
   * value for that attribute. For the primary key, you must provide all of the attributes. For
   * example, with a simple primary key, you only need to provide a value for the partition key. For
   * a composite primary key, you must provide values for both the partition key and the sort key.
   */
  key: Record<string, AttributeValue>;
  /**
   * This is a legacy parameter. Use UpdateExpression instead. For more information, see
   * AttributeUpdates in the Amazon DynamoDB Developer Guide.
   */
  attributeUpdates?: Record<string, AttributeValueUpdate>;
  /**
   * This is a legacy parameter. Use ConditionExpression instead. For more information, see Expected
   * in the Amazon DynamoDB Developer Guide.
   */
  expected?: Record<string, ExpectedAttributeValue>;
  /**
   * This is a legacy parameter. Use ConditionExpression instead. For more information, see
   * ConditionalOperator in the Amazon DynamoDB Developer Guide.
   */
  conditionalOperator?: ConditionalOperatorAmazonDynamoDbItemsApi;
  /**
   * Use ReturnValues if you want to get the item attributes as they appear before or after they are
   * successfully updated. For UpdateItem, the valid values are: NONE - If ReturnValues is not
   * specified, or if its value is NONE, then nothing is returned. (This setting is the default for
   * ReturnValues.) ALL_OLD - Returns all of the attributes of the item, as they appeared before the
   * UpdateItem operation. UPDATED_OLD - Returns only the updated attributes, as they appeared
   * before the UpdateItem operation. ALL_NEW - Returns all of the attributes of the item, as they
   * appear after the UpdateItem operation.
   */
  returnValues?: ReturnValuesUpdateItemInput;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * Determines whether item collection metrics are returned. If set to SIZE, the response includes
   * statistics about item collections, if any, that were modified during the operation are returned
   * in the response. If set to NONE (the default), no statistics are returned.
   */
  returnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  /**
   * An expression that defines one or more attributes to be updated, the action to be performed on
   * them, and new values for them. The following action values are available for UpdateExpression.
   * SET - Adds one or more attributes and values to an item. If any of these attributes already
   * exist, they are replaced by the new values. You can also use SET to add or subtract from an
   * attribute that is of type Number. For example: SET myNum = myNum + :val SET supports the
   * following functions: if_not_exists (path, operand) - if the item does not contain an attribute
   * at the specified path, then if_not_exists
   */
  updateExpression?: string;
  /**
   * A condition that must be satisfied in order for a conditional update to succeed. An expression
   * can contain any of the following: Functions: attribute_exists | attribute_not_exists |
   * attribute_type | contains | begins_with | size These function names are case-sensitive.
   * Comparison operators: = | <> | | = | BETWEEN | IN Logical operators: AND | OR | NOT For more
   * information about condition expressions, see Specifying Conditions in the Amazon DynamoDB
   * Developer Guide.
   */
  conditionExpression?: string;
  /**
   * One or more substitution tokens for attribute names in an expression. The following are some
   * use cases for using ExpressionAttributeNames: To access an attribute whose name conflicts with
   * a DynamoDB reserved word. To create a placeholder for repeating occurrences of an attribute
   * name in an expression. To prevent special characters in an attribute name from being
   * misinterpreted in an expression. Use the # character in an expression to dereference an
   * attribute name. For example, consider the following attribute name: Percentile The name of this
   * attribute conflicts with a reserved word, so it can
   */
  expressionAttributeNames?: Record<string, string>;
  /**
   * One or more values that can be substituted in an expression. Use the : (colon) character in an
   * expression to dereference an attribute value. For example, suppose that you wanted to check
   * whether the value of the ProductStatus attribute was one of the following: Available |
   * Backordered | Discontinued You would first need to specify ExpressionAttributeValues as
   * follows: { ":avail":{"S":"Available"}, ":back":{"S":"Backordered"},
   * ":disc":{"S":"Discontinued"} } You could then use these values in an expression, such as this:
   * ProductStatus IN (:avail, :back, :disc) For more information on expression
   */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /**
   * An optional parameter that returns the item attributes for an UpdateItem operation that failed
   * a condition check. There is no additional cost associated with requesting a return value aside
   * from the small network and processing overhead of receiving a larger response. No read capacity
   * units are consumed.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureUpdateItemInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateItemInputSchema: Schema<UpdateItemInput> = s.object<UpdateItemInput>(
  {
    tableName: s.string(),
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    attributeUpdates: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueUpdateSchema),
      ),
    ),
    expected: s.optional(
      s.record(
        s.string(),
        s.lazy(() => expectedAttributeValueSchema),
      ),
    ),
    conditionalOperator: s.optional(s.lazy(() => conditionalOperatorAmazonDynamoDbItemsApiSchema)),
    returnValues: s.optional(s.lazy(() => returnValuesUpdateItemInputSchema)),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    returnItemCollectionMetrics: s.optional(s.lazy(() => returnItemCollectionMetricsSchema)),
    updateExpression: s.optional(s.string()),
    conditionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailureUpdateItemInputSchema),
    ),
    _keysMap: {
      tableName: "TableName",
      key: "Key",
      attributeUpdates: "AttributeUpdates",
      expected: "Expected",
      conditionalOperator: "ConditionalOperator",
      returnValues: "ReturnValues",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      returnItemCollectionMetrics: "ReturnItemCollectionMetrics",
      updateExpression: "UpdateExpression",
      conditionExpression: "ConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
