import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeToLiveSpecification = {
  /** Indicates whether TTL is to be enabled (true) or disabled (false) on the table. */
  enabled: boolean;
  /** The name of the TTL attribute used to store the expiration time for items in the table. */
  attributeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeToLiveSpecificationSchema: Schema<TimeToLiveSpecification> =
  s.object<TimeToLiveSpecification>(
    {
      enabled: s.boolean(),
      attributeName: s.string(),
      _keysMap: {
        enabled: "Enabled",
        attributeName: "AttributeName",
      },
    },
    { additionalProperties: s.json() },
  );
