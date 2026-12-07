import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaxSseSpecification = {
  /**
   * Indicates whether server-side encryption is enabled (true) or disabled (false) on the cluster.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daxSseSpecificationSchema: Schema<DaxSseSpecification> = s.object<DaxSseSpecification>(
  {
    enabled: s.boolean(),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
