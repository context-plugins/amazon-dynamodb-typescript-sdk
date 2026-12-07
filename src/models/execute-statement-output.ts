import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type ExecuteStatementOutput = {
  /**
   * If a read operation was used, this property will contain the result of the read operation; a
   * map of attribute names and their values. For the write operations this value will be empty.
   */
  items?: AttributeValue[];
  /**
   * If the response of a read request exceeds the response payload limit DynamoDB will set this
   * value in the response. If set, you can use that this value in the subsequent request to get the
   * remaining results.
   */
  nextToken?: string;
  consumedCapacity?: ConsumedCapacity;
  /**
   * The primary key of the item where the operation stopped, inclusive of the previous result set.
   * Use this value to start a new operation, excluding this value in the new request. If
   * LastEvaluatedKey is empty, then the "last page" of results has been processed and there is no
   * more data to be retrieved. If LastEvaluatedKey is not empty, it does not necessarily mean that
   * there is more data in the result set. The only way to know when you have reached the end of the
   * result set is when LastEvaluatedKey is empty.
   */
  lastEvaluatedKey?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeStatementOutputSchema: Schema<ExecuteStatementOutput> = s.object<ExecuteStatementOutput>(
  {
    items: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    nextToken: s.optional(s.string()),
    consumedCapacity: s.optional(s.lazy(() => consumedCapacitySchema)),
    lastEvaluatedKey: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
      consumedCapacity: "ConsumedCapacity",
      lastEvaluatedKey: "LastEvaluatedKey",
    },
  },
  { additionalProperties: s.json() },
);
