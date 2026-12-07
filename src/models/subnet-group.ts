import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";
import { supportedNetworkTypeSchema, type SupportedNetworkType } from "./supported-network-type.js";

export type SubnetGroup = {
  /** The name of the subnet group. */
  subnetGroupName?: string;
  /** The description of the subnet group. */
  description?: string;
  /** The Amazon Virtual Private Cloud identifier (VPC ID) of the subnet group. */
  vpcId?: string;
  /** A list of subnets associated with the subnet group. */
  subnets?: Subnet[];
  /**
   * The network types supported by this subnet. Returns an array of strings that can include ipv4,
   * ipv6, or both, indicating whether the subnet group supports IPv4 only, IPv6 only, or dual-stack
   * deployments.
   */
  supportedNetworkTypes?: SupportedNetworkType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetGroupSchema: Schema<SubnetGroup> = s.object<SubnetGroup>(
  {
    subnetGroupName: s.optional(s.string()),
    description: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnets: s.optional(s.array(s.lazy(() => subnetSchema))),
    supportedNetworkTypes: s.optional(s.array(s.lazy(() => supportedNetworkTypeSchema))),
    _keysMap: {
      subnetGroupName: "SubnetGroupName",
      description: "Description",
      vpcId: "VpcId",
      subnets: "Subnets",
      supportedNetworkTypes: "SupportedNetworkTypes",
    },
  },
  { additionalProperties: s.json() },
);
