import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type QueryOutput = {
  /**
   * An array of item attributes that match the query criteria. Each element in this array consists
   * of an attribute name and the value for that attribute.
   */
  items?: AttributeValue[];
  /**
   * The number of items in the response. If you used a QueryFilter in the request, then Count is
   * the number of items returned after the filter was applied, and ScannedCount is the number of
   * matching items before the filter was applied. If you did not use a filter in the request, then
   * Count and ScannedCount are the same.
   */
  count?: number;
  /**
   * The number of items evaluated, before any QueryFilter is applied. A high ScannedCount value
   * with few, or no, Count results indicates an inefficient Query operation. For more information,
   * see Count and ScannedCount in the Amazon DynamoDB Developer Guide. If you did not use a filter
   * in the request, then ScannedCount is the same as Count.
   */
  scannedCount?: number;
  /**
   * The primary key of the item where the operation stopped, inclusive of the previous result set.
   * Use this value to start a new operation, excluding this value in the new request. If
   * LastEvaluatedKey is empty, then the "last page" of results has been processed and there is no
   * more data to be retrieved. If LastEvaluatedKey is not empty, it does not necessarily mean that
   * there is more data in the result set. The only way to know when you have reached the end of the
   * result set is when LastEvaluatedKey is empty.
   */
  lastEvaluatedKey?: Record<string, AttributeValue>;
  consumedCapacity?: ConsumedCapacity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryOutputSchema: Schema<QueryOutput> = s.object<QueryOutput>(
  {
    items: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    count: s.optional(s.int()),
    scannedCount: s.optional(s.int()),
    lastEvaluatedKey: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    consumedCapacity: s.optional(s.lazy(() => consumedCapacitySchema)),
    _keysMap: {
      items: "Items",
      count: "Count",
      scannedCount: "ScannedCount",
      lastEvaluatedKey: "LastEvaluatedKey",
      consumedCapacity: "ConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
