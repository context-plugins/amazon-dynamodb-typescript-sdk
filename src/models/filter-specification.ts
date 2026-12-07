import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type FilterSpecification = {
  /**
   * A condition that filters which items are included in the export. This parameter uses the same
   * syntax as FilterExpression in Query and Scan. If you don't provide KeyConditionExpression, this
   * expression can also reference key attributes. If you don't specify this parameter, all items
   * are included in the export.
   */
  filterExpression?: string;
  /**
   * The attributes you want to retrieve for items included in the export. Separate attribute names
   * in the expression with commas. If you don't specify this parameter, all attributes are
   * returned.
   */
  projectionExpression?: string;
  /**
   * A condition expression that filters items by key values. The expression must test equality on a
   * single partition key value and can optionally compare a sort key value. This parameter uses the
   * same syntax as KeyConditionExpression in Query. When you provide this parameter,
   * FilterExpression can only reference non-key attributes. If you don't specify this parameter,
   * all items are eligible for export.
   */
  keyConditionExpression?: string;
  /**
   * One or more substitution tokens for attribute names in an expression. For more information, see
   * Expression Attribute Names in the Amazon DynamoDB Developer Guide.
   */
  expressionAttributeNames?: Record<string, string>;
  /**
   * One or more values that can be substituted in an expression. For more information, see
   * Expression Attribute Values in the Amazon DynamoDB Developer Guide.
   */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSpecificationSchema: Schema<FilterSpecification> = s.object<FilterSpecification>(
  {
    filterExpression: s.optional(s.string()),
    projectionExpression: s.optional(s.string()),
    keyConditionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      filterExpression: "FilterExpression",
      projectionExpression: "ProjectionExpression",
      keyConditionExpression: "KeyConditionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
    },
  },
  { additionalProperties: s.json() },
);
