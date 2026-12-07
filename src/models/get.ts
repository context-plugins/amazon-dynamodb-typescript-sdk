import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type Get = {
  /**
   * A map of attribute names to AttributeValue objects that specifies the primary key of the item
   * to retrieve.
   */
  key: Record<string, AttributeValue>;
  /**
   * The name of the table from which to retrieve the specified item. You can also provide the
   * Amazon Resource Name (ARN) of the table in this parameter.
   */
  tableName: string;
  /**
   * A string that identifies one or more attributes of the specified item to retrieve from the
   * table. The attributes in the expression must be separated by commas. If no attribute names are
   * specified, then all attributes of the specified item are returned. If any of the requested
   * attributes are not found, they do not appear in the result.
   */
  projectionExpression?: string;
  /** One or more substitution tokens for attribute names in the ProjectionExpression parameter. */
  expressionAttributeNames?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSchema: Schema<Get> = s.object<Get>(
  {
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    tableName: s.string(),
    projectionExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      key: "Key",
      tableName: "TableName",
      projectionExpression: "ProjectionExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
    },
  },
  { additionalProperties: s.json() },
);
