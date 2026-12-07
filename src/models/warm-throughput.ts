import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarmThroughput = {
  /** Represents the number of read operations your base table can instantaneously support. */
  readUnitsPerSecond?: number;
  /** Represents the number of write operations your base table can instantaneously support. */
  writeUnitsPerSecond?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmThroughputSchema: Schema<WarmThroughput> = s.object<WarmThroughput>(
  {
    readUnitsPerSecond: s.optional(s.int()),
    writeUnitsPerSecond: s.optional(s.int()),
    _keysMap: {
      readUnitsPerSecond: "ReadUnitsPerSecond",
      writeUnitsPerSecond: "WriteUnitsPerSecond",
    },
  },
  { additionalProperties: s.json() },
);
