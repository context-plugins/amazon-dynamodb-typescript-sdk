import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keysAndAttributesSchema, type KeysAndAttributes } from "./keys-and-attributes.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";

export type BatchGetItemInput = {
  /**
   * A map of one or more table names or table ARNs and, for each table, a map that describes one or
   * more items to retrieve from that table. Each table name or ARN can be used only once per
   * BatchGetItem request. Each element in the map of items to retrieve consists of the following:
   * ConsistentRead - If true, a strongly consistent read is used; if false (the default), an
   * eventually consistent read is used. ExpressionAttributeNames - One or more substitution tokens
   * for attribute names in the ProjectionExpression parameter. The following are some use cases for
   * using ExpressionAttributeNames: To access
   */
  requestItems: Record<string, KeysAndAttributes>;
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetItemInputSchema: Schema<BatchGetItemInput> = s.object<BatchGetItemInput>(
  {
    requestItems: s.record(
      s.string(),
      s.lazy(() => keysAndAttributesSchema),
    ),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
    _keysMap: {
      requestItems: "RequestItems",
      returnConsumedCapacity: "ReturnConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
