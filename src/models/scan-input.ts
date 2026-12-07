import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { conditionSchema, type Condition } from "./condition.js";
import { conditionalOperatorSchema, type ConditionalOperator } from "./conditional-operator.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";
import { selectSchema, type Select } from "./select.js";

export type ScanInput = {
  /**
   * The name of the table containing the requested items or if you provide IndexName, the name of
   * the table to which that index belongs. You can also provide the Amazon Resource Name (ARN) of
   * the table in this parameter.
   */
  tableName: string;
  /**
   * The name of a secondary index to scan. This index can be any local secondary index or global
   * secondary index. Note that if you use the IndexName parameter, you must also provide TableName.
   */
  indexName?: string;
  /**
   * This is a legacy parameter. Use ProjectionExpression instead. For more information, see
   * AttributesToGet in the Amazon DynamoDB Developer Guide.
   */
  attributesToGet?: string[];
  /**
   * The maximum number of items to evaluate (not necessarily the number of matching items). If
   * DynamoDB processes the number of items up to the limit while processing the results, it stops
   * the operation and returns the matching values up to that point, and a key in LastEvaluatedKey
   * to apply in a subsequent operation, so that you can pick up where you left off. Also, if the
   * processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops the operation
   * and returns the matching values up to the limit, and a key in LastEvaluatedKey to apply in a
   * subsequent operation to continue the ope
   */
  limit?: number;
  /**
   * The attributes to be returned in the result. You can retrieve all item attributes, specific
   * item attributes, the count of matching items, or in the case of an index, some or all of the
   * attributes projected into the index. ALL_ATTRIBUTES - Returns all of the item attributes from
   * the specified table or index. If you query a local secondary index, then for each matching item
   * in the index, DynamoDB fetches the entire item from the parent table. If the index is
   * configured to project all item attributes, then all of the data can be obtained from the local
   * secondary index, and no fetching is required
   */
  select?: Select;
  /**
   * This is a legacy parameter. Use FilterExpression instead. For more information, see ScanFilter
   * in the Amazon DynamoDB Developer Guide.
   */
  scanFilter?: Record<string, Condition>;
  /**
   * This is a legacy parameter. Use FilterExpression instead. For more information, see
   * ConditionalOperator in the Amazon DynamoDB Developer Guide.
   */
  conditionalOperator?: ConditionalOperator;
  /**
   * The primary key of the first item that this operation will evaluate. Use the value that was
   * returned for LastEvaluatedKey in the previous operation. The data type for ExclusiveStartKey
   * must be String, Number or Binary. No set data types are allowed. In a parallel scan, a Scan
   * request that includes ExclusiveStartKey must specify the same segment whose previous Scan
   * returned the corresponding value of LastEvaluatedKey.
   */
  exclusiveStartKey?: Record<string, AttributeValue>;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * For a parallel Scan request, TotalSegments represents the total number of segments into which
   * the Scan operation will be divided. The value of TotalSegments corresponds to the number of
   * application workers that will perform the parallel scan. For example, if you want to use four
   * application threads to scan a table or an index, specify a TotalSegments value of 4. The value
   * for TotalSegments must be greater than or equal to 1, and less than or equal to 1000000. If you
   * specify a TotalSegments value of 1, the Scan operation will be sequential rather than parallel.
   * If you specify TotalSegments, you
   */
  totalSegments?: number;
  /**
   * For a parallel Scan request, Segment identifies an individual segment to be scanned by an
   * application worker. Segment IDs are zero-based, so the first segment is always 0. For example,
   * if you want to use four application threads to scan a table or an index, then the first thread
   * specifies a Segment value of 0, the second thread specifies 1, and so on. The value of
   * LastEvaluatedKey returned from a parallel Scan request must be used as ExclusiveStartKey with
   * the same segment ID in a subsequent Scan operation. The value for Segment must be greater than
   * or equal to 0, and less than the value provi
   */
  segment?: number;
  /**
   * A string that identifies one or more attributes to retrieve from the specified table or index.
   * These attributes can include scalars, sets, or elements of a JSON document. The attributes in
   * the expression must be separated by commas. If no attribute names are specified, then all
   * attributes will be returned. If any of the requested attributes are not found, they will not
   * appear in the result. For more information, see Specifying Item Attributes in the Amazon
   * DynamoDB Developer Guide.
   */
  projectionExpression?: string;
  /**
   * A string that contains conditions that DynamoDB applies after the Scan operation, but before
   * the data is returned to you. Items that do not satisfy the FilterExpression criteria are not
   * returned. A FilterExpression is applied after the items have already been read; the process of
   * filtering does not consume any additional read capacity units. For more information, see Filter
   * Expressions in the Amazon DynamoDB Developer Guide.
   */
  filterExpression?: string;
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
   * A Boolean value that determines the read consistency model during the scan: If ConsistentRead
   * is false, then the data returned from Scan might not contain the results from other recently
   * completed write operations (PutItem, UpdateItem, or DeleteItem). If ConsistentRead is true,
   * then all of the write operations that completed before the Scan began are guaranteed to be
   * contained in the Scan response. The default setting for ConsistentRead is false. The
   * ConsistentRead parameter is not supported on global secondary indexes. If you scan a global
   * secondary index with ConsistentRead set to true, you
   */
  consistentRead?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanInputSchema: Schema<ScanInput> = s.object<ScanInput>(
  {
    tableName: s.string(),
    indexName: s.optional(s.string()),
    attributesToGet: s.optional(s.array(s.string())),
    limit: s.optional(s.int()),
    select: s.optional(s.lazy(() => selectSchema)),
    scanFilter: s.optional(
      s.record(
        s.string(),
        s.lazy(() => conditionSchema),
      ),
    ),
    conditionalOperator: s.optional(s.lazy(() => conditionalOperatorSchema)),
    exclusiveStartKey: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    totalSegments: s.optional(s.int()),
    segment: s.optional(s.int()),
    projectionExpression: s.optional(s.string()),
    filterExpression: s.optional(s.string()),
    expressionAttributeNames: s.optional(s.record(s.string(), s.string())),
    expressionAttributeValues: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    consistentRead: s.optional(s.boolean()),
    _keysMap: {
      tableName: "TableName",
      indexName: "IndexName",
      attributesToGet: "AttributesToGet",
      limit: "Limit",
      select: "Select",
      scanFilter: "ScanFilter",
      conditionalOperator: "ConditionalOperator",
      exclusiveStartKey: "ExclusiveStartKey",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      totalSegments: "TotalSegments",
      segment: "Segment",
      projectionExpression: "ProjectionExpression",
      filterExpression: "FilterExpression",
      expressionAttributeNames: "ExpressionAttributeNames",
      expressionAttributeValues: "ExpressionAttributeValues",
      consistentRead: "ConsistentRead",
    },
  },
  { additionalProperties: s.json() },
);
