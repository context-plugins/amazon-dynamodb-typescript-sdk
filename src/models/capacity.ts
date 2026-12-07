import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Capacity = {
  /** The total number of read capacity units consumed on a table or an index. */
  readCapacityUnits?: number;
  /** The total number of write capacity units consumed on a table or an index. */
  writeCapacityUnits?: number;
  /** The total number of capacity units consumed on a table or an index. */
  capacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacitySchema: Schema<Capacity> = s.object<Capacity>(
  {
    readCapacityUnits: s.optional(s.float64()),
    writeCapacityUnits: s.optional(s.float64()),
    capacityUnits: s.optional(s.float64()),
    _keysMap: {
      readCapacityUnits: "ReadCapacityUnits",
      writeCapacityUnits: "WriteCapacityUnits",
      capacityUnits: "CapacityUnits",
    },
  },
  { additionalProperties: s.json() },
);
