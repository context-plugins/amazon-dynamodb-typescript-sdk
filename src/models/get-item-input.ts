import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";

export type GetItemInput = {
  /**
   * The name of the table containing the requested item. You can also provide the Amazon Resource
   * Name (ARN) of the table in this parameter.
   */
  tableName: string;
  /**
   * A map of attribute names to AttributeValue objects, representing the primary key of the item to
   * retrieve. For the primary key, you must provide all of the attributes. For example, with a
   * simple primary key, you only need to provide a value for the partition key. For a composite
   * primary key, you must provide values for both the partition key and the sort key.
   */
  key: Record<string, AttributeValue>;
  /**
   * This is a legacy parameter. Use ProjectionExpression instead. For more information, see
   * AttributesToGet in the Amazon DynamoDB Developer Guide.
   */
  attributesToGet?: string[];
  /**
   * Determines the read consistency model: If set to true, then the operation uses strongly
   * consistent reads; otherwise, the operation uses eventually consistent reads.
   */
  consistentRead?: boolean;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * A string that identifies one or more attributes to retrieve from the table. These attributes
   * can include scalars, sets, or elements of a JSON document. The attributes in the expression
   * must be separated by commas. If no attribute names are specified, then all attributes are
   * returned. If any of the requested attributes are not found, they do not appear in the result.
   * For more information, see Specifying Item Attributes in the Amazon DynamoDB Developer Guide.
   */
  projectionExpression?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getItemInputSchema: Schema<GetItemInput> = s.object<GetItemInput>(
  {
    tableName: s.string(),
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    attributesToGet: s.optional(s.array(s.string())),
    consistentRead: s.optional(s.boolean()),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    projectionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      tableName: "TableName",
      key: "Key",
      attributesToGet: "AttributesToGet",
      consistentRead: "ConsistentRead",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      projectionExpression: "ProjectionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
    },
  },
  { additionalProperties: s.json() },
);
