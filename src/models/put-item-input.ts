import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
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
  returnValuesOnConditionCheckFailurePutItemInputSchema,
  type ReturnValuesOnConditionCheckFailurePutItemInput,
} from "./return-values-on-condition-check-failure-put-item-input.js";
import {
  returnValuesPutItemInputSchema,
  type ReturnValuesPutItemInput,
} from "./return-values-put-item-input.js";

export type PutItemInput = {
  /**
   * The name of the table to contain the item. You can also provide the Amazon Resource Name (ARN)
   * of the table in this parameter.
   */
  tableName: string;
  /**
   * A map of attribute name/value pairs, one for each attribute. Only the primary key attributes
   * are required; you can optionally provide other attribute name-value pairs for the item. You
   * must provide all of the attributes for the primary key. For example, with a simple primary key,
   * you only need to provide a value for the partition key. For a composite primary key, you must
   * provide both values for both the partition key and the sort key. If you specify any attributes
   * that are part of an index key, then the data types for those attributes must match those of the
   * schema in the table's attribute de
   */
  item: Record<string, AttributeValue>;
  /**
   * This is a legacy parameter. Use ConditionExpression instead. For more information, see Expected
   * in the Amazon DynamoDB Developer Guide.
   */
  expected?: Record<string, ExpectedAttributeValue>;
  /**
   * Use ReturnValues if you want to get the item attributes as they appeared before they were
   * updated with the PutItem request. For PutItem, the valid values are: NONE - If ReturnValues is
   * not specified, or if its value is NONE, then nothing is returned. (This setting is the default
   * for ReturnValues.) ALL_OLD - If PutItem overwrote an attribute name-value pair, then the
   * content of the old item is returned. The values returned are strongly consistent. There is no
   * additional cost associated with requesting a return value aside from the small network and
   * processing overhead of receiving a larger resp
   */
  returnValues?: ReturnValuesPutItemInput;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * Determines whether item collection metrics are returned. If set to SIZE, the response includes
   * statistics about item collections, if any, that were modified during the operation are returned
   * in the response. If set to NONE (the default), no statistics are returned.
   */
  returnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  /**
   * This is a legacy parameter. Use ConditionExpression instead. For more information, see
   * ConditionalOperator in the Amazon DynamoDB Developer Guide.
   */
  conditionalOperator?: ConditionalOperatorAmazonDynamoDbItemsApi;
  /**
   * A condition that must be satisfied in order for a conditional PutItem operation to succeed. An
   * expression can contain any of the following: Functions: attribute_exists | attribute_not_exists
   * | attribute_type | contains | begins_with | size These function names are case-sensitive.
   * Comparison operators: = | <> | | = | BETWEEN | IN Logical operators: AND | OR | NOT For more
   * information on condition expressions, see Condition Expressions in the Amazon DynamoDB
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
   * An optional parameter that returns the item attributes for a PutItem operation that failed a
   * condition check. There is no additional cost associated with requesting a return value aside
   * from the small network and processing overhead of receiving a larger response. No read capacity
   * units are consumed.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailurePutItemInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putItemInputSchema: Schema<PutItemInput> = s.object<PutItemInput>(
  {
    tableName: s.string(),
    item: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    expected: s.optional(
      s.record(
        s.string(),
        s.lazy(() => expectedAttributeValueSchema),
      ),
    ),
    returnValues: s.optional(s.lazy(() => returnValuesPutItemInputSchema)),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    returnItemCollectionMetrics: s.optional(s.lazy(() => returnItemCollectionMetricsSchema)),
    conditionalOperator: s.optional(s.lazy(() => conditionalOperatorAmazonDynamoDbItemsApiSchema)),
    conditionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailurePutItemInputSchema),
    ),
    _keysMap: {
      tableName: "TableName",
      item: "Item",
      expected: "Expected",
      returnValues: "ReturnValues",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      returnItemCollectionMetrics: "ReturnItemCollectionMetrics",
      conditionalOperator: "ConditionalOperator",
      conditionExpression: "ConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
