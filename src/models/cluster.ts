import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterEndpointEncryptionTypeSchema,
  type ClusterEndpointEncryptionType,
} from "./cluster-endpoint-encryption-type.js";
import { daxEndpointSchema, type DaxEndpoint } from "./dax-endpoint.js";
import { daxSseDescriptionSchema, type DaxSseDescription } from "./dax-sse-description.js";
import { networkTypeSchema, type NetworkType } from "./network-type.js";
import { nodeSchema, type Node } from "./node.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";
import { parameterGroupStatusSchema, type ParameterGroupStatus } from "./parameter-group-status.js";
import { securityGroupMembershipSchema, type SecurityGroupMembership } from "./security-group-membership.js";

export type Cluster = {
  /** The name of the DAX cluster. */
  clusterName?: string;
  /** The description of the cluster. */
  description?: string;
  /** The Amazon Resource Name (ARN) that uniquely identifies the cluster. */
  clusterArn?: string;
  /** The total number of nodes in the cluster. */
  totalNodes?: number;
  /** The number of nodes in the cluster that are active (i.e., capable of serving requests). */
  activeNodes?: number;
  /**
   * The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)
   */
  nodeType?: string;
  /** The current status of the cluster. */
  status?: string;
  clusterDiscoveryEndpoint?: DaxEndpoint;
  /** A list of nodes to be removed from the cluster. */
  nodeIdsToRemove?: string[];
  /** A list of nodes that are currently in the cluster. */
  nodes?: Node[];
  /**
   * A range of time when maintenance of DAX cluster software will be performed. For example:
   * sun:01:00-sun:09:00. Cluster maintenance normally takes less than 30 minutes, and is performed
   * automatically within the maintenance window.
   */
  preferredMaintenanceWindow?: string;
  notificationConfiguration?: NotificationConfiguration;
  /** The subnet group where the DAX cluster is running. */
  subnetGroup?: string;
  /** A list of security groups, and the status of each, for the nodes in the cluster. */
  securityGroups?: SecurityGroupMembership[];
  /**
   * A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume
   * this role and use the role's permissions to access DynamoDB on your behalf.
   */
  iamRoleArn?: string;
  parameterGroup?: ParameterGroupStatus;
  sseDescription?: DaxSseDescription;
  /**
   * The type of encryption supported by the cluster's endpoint. Values are: NONE for no encryption
   * TLS for Transport Layer Security
   */
  clusterEndpointEncryptionType?: ClusterEndpointEncryptionType;
  /**
   * The IP address type of the cluster. Values are: ipv4 - IPv4 addresses only ipv6 - IPv6
   * addresses only dual_stack - Both IPv4 and IPv6 addresses
   */
  networkType?: NetworkType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSchema: Schema<Cluster> = s.object<Cluster>(
  {
    clusterName: s.optional(s.string()),
    description: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    totalNodes: s.optional(s.int()),
    activeNodes: s.optional(s.int()),
    nodeType: s.optional(s.string()),
    status: s.optional(s.string()),
    clusterDiscoveryEndpoint: s.optional(s.lazy(() => daxEndpointSchema)),
    nodeIdsToRemove: s.optional(s.array(s.string())),
    nodes: s.optional(s.array(s.lazy(() => nodeSchema))),
    preferredMaintenanceWindow: s.optional(s.string()),
    notificationConfiguration: s.optional(s.lazy(() => notificationConfigurationSchema)),
    subnetGroup: s.optional(s.string()),
    securityGroups: s.optional(s.array(s.lazy(() => securityGroupMembershipSchema))),
    iamRoleArn: s.optional(s.string()),
    parameterGroup: s.optional(s.lazy(() => parameterGroupStatusSchema)),
    sseDescription: s.optional(s.lazy(() => daxSseDescriptionSchema)),
    clusterEndpointEncryptionType: s.optional(s.lazy(() => clusterEndpointEncryptionTypeSchema)),
    networkType: s.optional(s.lazy(() => networkTypeSchema)),
    _keysMap: {
      clusterName: "ClusterName",
      description: "Description",
      clusterArn: "ClusterArn",
      totalNodes: "TotalNodes",
      activeNodes: "ActiveNodes",
      nodeType: "NodeType",
      status: "Status",
      clusterDiscoveryEndpoint: "ClusterDiscoveryEndpoint",
      nodeIdsToRemove: "NodeIdsToRemove",
      nodes: "Nodes",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      notificationConfiguration: "NotificationConfiguration",
      subnetGroup: "SubnetGroup",
      securityGroups: "SecurityGroups",
      iamRoleArn: "IamRoleArn",
      parameterGroup: "ParameterGroup",
      sseDescription: "SSEDescription",
      clusterEndpointEncryptionType: "ClusterEndpointEncryptionType",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
