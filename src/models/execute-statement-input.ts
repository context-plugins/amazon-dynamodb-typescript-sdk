import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";
import {
  returnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApiSchema,
  type ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi,
} from "./return-values-on-condition-check-failure-amazon-dynamo-db-queries-api.js";

export type ExecuteStatementInput = {
  /** The PartiQL statement representing the operation to run. */
  statement: string;
  /** The parameters for the PartiQL statement, if any. */
  parameters?: AttributeValue[];
  /**
   * The consistency of a read operation. If set to true, then a strongly consistent read is used;
   * otherwise, an eventually consistent read is used.
   */
  consistentRead?: boolean;
  /**
   * Set this value to get remaining results, if NextToken was returned in the statement response.
   */
  nextToken?: string;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /**
   * The maximum number of items to evaluate (not necessarily the number of matching items). If
   * DynamoDB processes the number of items up to the limit while processing the results, it stops
   * the operation and returns the matching values up to that point, along with a key in
   * LastEvaluatedKey to apply in a subsequent operation so you can pick up where you left off.
   * Also, if the processed dataset size exceeds 1 MB before DynamoDB reaches this limit, it stops
   * the operation and returns the matching values up to the limit, and a key in LastEvaluatedKey to
   * apply in a subsequent operation to continue the op
   */
  limit?: number;
  /**
   * An optional parameter that returns the item attributes for an ExecuteStatement operation that
   * failed a condition check. There is no additional cost associated with requesting a return value
   * aside from the small network and processing overhead of receiving a larger response. No read
   * capacity units are consumed.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeStatementInputSchema: Schema<ExecuteStatementInput> = s.object<ExecuteStatementInput>(
  {
    statement: s.string(),
    parameters: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    consistentRead: s.optional(s.boolean()),
    nextToken: s.optional(s.string()),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    limit: s.optional(s.int()),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApiSchema),
    ),
    _keysMap: {
      statement: "Statement",
      parameters: "Parameters",
      consistentRead: "ConsistentRead",
      nextToken: "NextToken",
      returnConsumedCapacity: "ReturnConsumedCapacity",
      limit: "Limit",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
