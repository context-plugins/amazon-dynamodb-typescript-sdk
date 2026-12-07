import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTableWarmThroughputDescriptionSchema,
  type StatusTableWarmThroughputDescription,
} from "./status-table-warm-throughput-description.js";

export type TableWarmThroughputDescription = {
  /** Represents the base table's warm throughput value in read units per second. */
  readUnitsPerSecond?: number;
  /** Represents the base table's warm throughput value in write units per second. */
  writeUnitsPerSecond?: number;
  /** Represents warm throughput value of the base table. */
  status?: StatusTableWarmThroughputDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableWarmThroughputDescriptionSchema: Schema<TableWarmThroughputDescription> =
  s.object<TableWarmThroughputDescription>(
    {
      readUnitsPerSecond: s.optional(s.int()),
      writeUnitsPerSecond: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusTableWarmThroughputDescriptionSchema)),
      _keysMap: {
        readUnitsPerSecond: "ReadUnitsPerSecond",
        writeUnitsPerSecond: "WriteUnitsPerSecond",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
