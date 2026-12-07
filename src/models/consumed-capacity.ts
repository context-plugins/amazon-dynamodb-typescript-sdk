import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacitySchema, type Capacity } from "./capacity.js";
import { vectorCapacitySchema, type VectorCapacity } from "./vector-capacity.js";

export type ConsumedCapacity = {
  /**
   * The name of the table that was affected by the operation. If you had specified the Amazon
   * Resource Name (ARN) of a table in the input, you'll see the table ARN in the response.
   */
  tableName?: string;
  /** The total number of capacity units consumed by the operation. */
  capacityUnits?: number;
  /** The total number of read capacity units consumed by the operation. */
  readCapacityUnits?: number;
  /** The total number of write capacity units consumed by the operation. */
  writeCapacityUnits?: number;
  table?: Capacity;
  /** The amount of throughput consumed on each local index affected by the operation. */
  localSecondaryIndexes?: Record<string, Capacity>;
  /** The amount of throughput consumed on each global index affected by the operation. */
  globalSecondaryIndexes?: Record<string, Capacity>;
  /**
   * The amount of throughput consumed on each vector index affected by the operation. Each entry
   * contains VectorWriteRequestBytes (for write operations) or VectorSearchRequestBytes (for search
   * operations).
   */
  vectorIndexes?: Record<string, VectorCapacity>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consumedCapacitySchema: Schema<ConsumedCapacity> = s.object<ConsumedCapacity>(
  {
    tableName: s.optional(s.string()),
    capacityUnits: s.optional(s.float64()),
    readCapacityUnits: s.optional(s.float64()),
    writeCapacityUnits: s.optional(s.float64()),
    table: s.optional(s.lazy(() => capacitySchema)),
    localSecondaryIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => capacitySchema),
      ),
    ),
    globalSecondaryIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => capacitySchema),
      ),
    ),
    vectorIndexes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => vectorCapacitySchema),
      ),
    ),
    _keysMap: {
      tableName: "TableName",
      capacityUnits: "CapacityUnits",
      readCapacityUnits: "ReadCapacityUnits",
      writeCapacityUnits: "WriteCapacityUnits",
      table: "Table",
      localSecondaryIndexes: "LocalSecondaryIndexes",
      globalSecondaryIndexes: "GlobalSecondaryIndexes",
      vectorIndexes: "VectorIndexes",
    },
  },
  { additionalProperties: s.json() },
);
