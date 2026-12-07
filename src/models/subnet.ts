import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedNetworkTypeSchema, type SupportedNetworkType } from "./supported-network-type.js";

export type Subnet = {
  /** The system-assigned identifier for the subnet. */
  subnetIdentifier?: string;
  /** The Availability Zone (AZ) for the subnet. */
  subnetAvailabilityZone?: string;
  /**
   * The network types supported by this subnet. Returns an array of strings that can include ipv4,
   * ipv6, or both, indicating whether the subnet supports IPv4 only, IPv6 only, or dual-stack
   * deployments.
   */
  supportedNetworkTypes?: SupportedNetworkType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetSchema: Schema<Subnet> = s.object<Subnet>(
  {
    subnetIdentifier: s.optional(s.string()),
    subnetAvailabilityZone: s.optional(s.string()),
    supportedNetworkTypes: s.optional(s.array(s.lazy(() => supportedNetworkTypeSchema))),
    _keysMap: {
      subnetIdentifier: "SubnetIdentifier",
      subnetAvailabilityZone: "SubnetAvailabilityZone",
      supportedNetworkTypes: "SupportedNetworkTypes",
    },
  },
  { additionalProperties: s.json() },
);
