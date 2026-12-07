import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";

export type SearchVectorsInput = {
  /** The name or Amazon Resource Name (ARN) of the table containing the vector index. */
  tableName: string;
  /** The name of the vector index to search. The index must be in the ACTIVE state. */
  indexName: string;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * One or more substitution tokens for attribute names in an expression. Use the # character in an
   * expression to dereference an attribute name.
   */
  expressionAttributeNames?: Record<string, string>;
  /**
   * One or more values that can be substituted in an expression. Use the : character in an
   * expression to dereference an attribute value.
   */
  expressionAttributeValues?: Record<string, AttributeValue>;
  /**
   * A string that identifies one or more attributes to retrieve from the index. Separate attribute
   * names with commas. If not specified, the operation returns all attributes projected into the
   * vector index. Only attributes projected into the vector index can be retrieved.
   */
  projectionExpression?: string;
  /**
   * The search vector to compare against the indexed vectors. Each element is a 32-bit IEEE-754
   * floating point number, provided in DynamoDB list format. The number of dimensions must match
   * the number of dimensions configured for the vector index.
   */
  searchVector: AttributeValue[];
  /**
   * A condition expression used to filter the vector search results. The expression can reference
   * attributes defined in the vector index search schema, including HASH and INLINE_FILTER key
   * elements. The HASH and INLINE_FILTER attributes support only the equality operator (=). You can
   * reference only top-level attributes from the search schema.
   */
  searchConditionExpression?: string;
  /** The number of most similar results to return. */
  topK: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchVectorsInputSchema: Schema<SearchVectorsInput> = s.object<SearchVectorsInput>(
  {
    tableName: s.string(),
    indexName: s.string(),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    projectionExpression: s.optional(s.string()),
    searchVector: s.array(s.lazy(() => attributeValueSchema)),
    searchConditionExpression: s.optional(s.string()),
    topK: s.int(),
    _keysMap: {
      tableName: "TableName",
      indexName: "IndexName",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      projectionExpression: "ProjectionExpression",
      searchVector: "SearchVector",
      searchConditionExpression: "SearchConditionExpression",
      topK: "TopK",
    },
  },
  { additionalProperties: s.json() },
);
