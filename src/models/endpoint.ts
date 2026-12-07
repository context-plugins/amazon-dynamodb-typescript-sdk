import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Endpoint = {
  /** IP address of the endpoint. */
  address: string;
  /** Endpoint cache time to live (TTL) value. */
  cachePeriodInMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    address: s.string(),
    cachePeriodInMinutes: s.int(),
    _keysMap: {
      address: "Address",
      cachePeriodInMinutes: "CachePeriodInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
