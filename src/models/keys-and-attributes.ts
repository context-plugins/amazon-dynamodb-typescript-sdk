import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type KeysAndAttributes = {
  /**
   * The primary key attribute values that define the items and the attributes associated with the
   * items.
   */
  keys: AttributeValue[];
  /**
   * This is a legacy parameter. Use ProjectionExpression instead. For more information, see Legacy
   * Conditional Parameters in the Amazon DynamoDB Developer Guide.
   */
  attributesToGet?: string[];
  /**
   * The consistency of a read operation. If set to true, then a strongly consistent read is used;
   * otherwise, an eventually consistent read is used.
   */
  consistentRead?: boolean;
  /**
   * A string that identifies one or more attributes to retrieve from the table. These attributes
   * can include scalars, sets, or elements of a JSON document. The attributes in the
   * ProjectionExpression must be separated by commas. If no attribute names are specified, then all
   * attributes will be returned. If any of the requested attributes are not found, they will not
   * appear in the result. For more information, see Accessing Item Attributes in the Amazon
   * DynamoDB Developer Guide.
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

export const keysAndAttributesSchema: Schema<KeysAndAttributes> = s.object<KeysAndAttributes>(
  {
    keys: s.array(s.lazy(() => attributeValueSchema)),
    attributesToGet: s.optional(s.array(s.string())),
    consistentRead: s.optional(s.boolean()),
    projectionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      keys: "Keys",
      attributesToGet: "AttributesToGet",
      consistentRead: "ConsistentRead",
      projectionExpression: "ProjectionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
    },
  },
  { additionalProperties: s.json() },
);
