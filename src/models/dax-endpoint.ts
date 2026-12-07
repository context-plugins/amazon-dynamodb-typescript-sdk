import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaxEndpoint = {
  /** The DNS hostname of the endpoint. */
  address?: string;
  /** The port number that applications should use to connect to the endpoint. */
  port?: number;
  /**
   * The URL that applications should use to connect to the endpoint. The default ports are 8111 for
   * the "dax" protocol and 9111 for the "daxs" protocol.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daxEndpointSchema: Schema<DaxEndpoint> = s.object<DaxEndpoint>(
  {
    address: s.optional(s.string()),
    port: s.optional(s.int()),
    url: s.optional(s.string()),
    _keysMap: {
      address: "Address",
      port: "Port",
      url: "URL",
    },
  },
  { additionalProperties: s.json() },
);
