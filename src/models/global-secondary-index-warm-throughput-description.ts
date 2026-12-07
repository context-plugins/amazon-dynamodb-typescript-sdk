import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGlobalSecondaryIndexWarmThroughputDescriptionSchema,
  type StatusGlobalSecondaryIndexWarmThroughputDescription,
} from "./status-global-secondary-index-warm-throughput-description.js";

export type GlobalSecondaryIndexWarmThroughputDescription = {
  /** Represents warm throughput read units per second value for a global secondary index. */
  readUnitsPerSecond?: number;
  /** Represents warm throughput write units per second value for a global secondary index. */
  writeUnitsPerSecond?: number;
  /**
   * Represents the warm throughput status being created or updated on a global secondary index. The
   * status can only be UPDATING or ACTIVE.
   */
  status?: StatusGlobalSecondaryIndexWarmThroughputDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalSecondaryIndexWarmThroughputDescriptionSchema: Schema<GlobalSecondaryIndexWarmThroughputDescription> =
  s.object<GlobalSecondaryIndexWarmThroughputDescription>(
    {
      readUnitsPerSecond: s.optional(s.int()),
      writeUnitsPerSecond: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusGlobalSecondaryIndexWarmThroughputDescriptionSchema)),
      _keysMap: {
        readUnitsPerSecond: "ReadUnitsPerSecond",
        writeUnitsPerSecond: "WriteUnitsPerSecond",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
