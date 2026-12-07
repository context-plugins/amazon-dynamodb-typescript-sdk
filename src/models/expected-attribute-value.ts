import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  comparisonOperatorAmazonDynamoDbItemsApiSchema,
  type ComparisonOperatorAmazonDynamoDbItemsApi,
} from "./comparison-operator-amazon-dynamo-db-items-api.js";

export type ExpectedAttributeValue = {
  /** Exactly one member is set. */
  value?: AttributeValue;
  /**
   * Causes DynamoDB to evaluate the value before attempting a conditional operation: If Exists is
   * true, DynamoDB will check to see if that attribute value already exists in the table. If it is
   * found, then the operation succeeds. If it is not found, the operation fails with a
   * ConditionCheckFailedException. If Exists is false, DynamoDB assumes that the attribute value
   * does not exist in the table. If in fact the value does not exist, then the assumption is valid
   * and the operation succeeds. If the value is found, despite the assumption that it does not
   * exist, the operation fails with a ConditionCheckF
   */
  exists?: boolean;
  /**
   * A comparator for evaluating attributes in the AttributeValueList. For example, equals, greater
   * than, less than, etc. The following comparison operators are available: EQ | NE | LE | LT | GE
   * | GT | NOT_NULL | NULL | CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN The following are
   * descriptions of each comparison operator. EQ : Equal. EQ is supported for all data types,
   * including lists and maps. AttributeValueList can contain only one AttributeValue element of
   * type String, Number, Binary, String Set, Number Set, or Binary Set. If an item contains an
   * AttributeValue element of a different typ
   */
  comparisonOperator?: ComparisonOperatorAmazonDynamoDbItemsApi;
  /**
   * One or more values to evaluate against the supplied attribute. The number of values in the list
   * depends on the ComparisonOperator being used. For type Number, value comparisons are numeric.
   * String value comparisons for greater than, equals, or less than are based on ASCII character
   * code values. For example, a is greater than A, and a is greater than B. For a list of code
   * values, see http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters. For Binary, DynamoDB
   * treats each byte of the binary data as unsigned when it compares binary values. For information
   * on specifying data types in JSON,
   */
  attributeValueList?: AttributeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expectedAttributeValueSchema: Schema<ExpectedAttributeValue> = s.object<ExpectedAttributeValue>(
  {
    value: s.optional(s.lazy(() => attributeValueSchema)),
    exists: s.optional(s.boolean()),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorAmazonDynamoDbItemsApiSchema)),
    attributeValueList: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    _keysMap: {
      value: "Value",
      exists: "Exists",
      comparisonOperator: "ComparisonOperator",
      attributeValueList: "AttributeValueList",
    },
  },
  { additionalProperties: s.json() },
);
