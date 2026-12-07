import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the cluster. Values are: ipv4 - IPv4 addresses only ipv6 - IPv6 addresses
 * only dual_stack - Both IPv4 and IPv6 addresses
 */
export const NetworkType = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual_stack",
} as const;
export type NetworkType = (typeof NetworkType)[keyof typeof NetworkType] | (string & {});

export const networkTypeSchema: EnumSchema<NetworkType> = s.enumOf<NetworkType>(NetworkType);
