import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";
import { keysAndAttributesSchema, type KeysAndAttributes } from "./keys-and-attributes.js";

export type BatchGetItemOutput = {
  /**
   * A map of table name or table ARN to a list of items. Each object in Responses consists of a
   * table name or ARN, along with a map of attribute data consisting of the data type and attribute
   * value.
   */
  responses?: Record<string, unknown>;
  /**
   * A map of tables and their respective keys that were not processed with the current response.
   * The UnprocessedKeys value is in the same form as RequestItems, so the value can be provided
   * directly to a subsequent BatchGetItem operation. For more information, see RequestItems in the
   * Request Parameters section. Each element consists of: Keys - An array of primary key attribute
   * values that define specific items in the table. ProjectionExpression - One or more attributes
   * to be retrieved from the table or index. By default, all attributes are returned. If a
   * requested attribute is not found, it does no
   */
  unprocessedKeys?: Record<string, KeysAndAttributes>;
  /**
   * The read capacity units consumed by the entire BatchGetItem operation. Each element consists
   * of: TableName - The table that consumed the provisioned throughput. CapacityUnits - The total
   * number of capacity units consumed.
   */
  consumedCapacity?: ConsumedCapacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetItemOutputSchema: Schema<BatchGetItemOutput> = s.object<BatchGetItemOutput>(
  {
    responses: s.optional(s.record(s.string(), s.unknown())),
    unprocessedKeys: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keysAndAttributesSchema),
      ),
    ),
    consumedCapacity: s.optional(s.array(s.lazy(() => consumedCapacitySchema))),
    _keysMap: {
      responses: "Responses",
      unprocessedKeys: "UnprocessedKeys",
      consumedCapacity: "ConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
