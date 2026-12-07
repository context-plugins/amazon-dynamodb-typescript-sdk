import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the IP protocol(s) the cluster uses for network communications. Values are: ipv4 - The
 * cluster is accessible only through IPv4 addresses ipv6 - The cluster is accessible only through
 * IPv6 addresses dual_stack - The cluster is accessible through both IPv4 and IPv6 addresses. If no
 * explicit NetworkType is provided, the network type is derived based on the subnet group's
 * configuration.
 */
export const NetworkTypeCreateClusterRequest = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual_stack",
} as const;
export type NetworkTypeCreateClusterRequest =
  | (typeof NetworkTypeCreateClusterRequest)[keyof typeof NetworkTypeCreateClusterRequest]
  | (string & {});

export const networkTypeCreateClusterRequestSchema: EnumSchema<NetworkTypeCreateClusterRequest> =
  s.enumOf<NetworkTypeCreateClusterRequest>(NetworkTypeCreateClusterRequest);
