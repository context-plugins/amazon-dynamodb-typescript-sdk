import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionedThroughputOverride = {
  /**
   * Replica-specific read capacity units. If not specified, uses the source table's read capacity
   * settings.
   */
  readCapacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedThroughputOverrideSchema: Schema<ProvisionedThroughputOverride> =
  s.object<ProvisionedThroughputOverride>(
    {
      readCapacityUnits: s.optional(s.int()),
      _keysMap: {
        readCapacityUnits: "ReadCapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
