import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OnDemandThroughputOverride = {
  /** Maximum number of read request units for the specified replica table. */
  maxReadRequestUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandThroughputOverrideSchema: Schema<OnDemandThroughputOverride> =
  s.object<OnDemandThroughputOverride>(
    {
      maxReadRequestUnits: s.optional(s.int()),
      _keysMap: {
        maxReadRequestUnits: "MaxReadRequestUnits",
      },
    },
    { additionalProperties: s.json() },
  );
