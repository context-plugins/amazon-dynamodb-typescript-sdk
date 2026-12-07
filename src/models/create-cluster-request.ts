import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterEndpointEncryptionTypeCreateClusterRequestSchema,
  type ClusterEndpointEncryptionTypeCreateClusterRequest,
} from "./cluster-endpoint-encryption-type-create-cluster-request.js";
import { daxSseSpecificationSchema, type DaxSseSpecification } from "./dax-sse-specification.js";
import { daxTagSchema, type DaxTag } from "./dax-tag.js";
import {
  networkTypeCreateClusterRequestSchema,
  type NetworkTypeCreateClusterRequest,
} from "./network-type-create-cluster-request.js";

export type CreateClusterRequest = {
  /**
   * The cluster identifier. This parameter is stored as a lowercase string. Constraints: A name
   * must contain from 1 to 20 alphanumeric characters or hyphens. The first character must be a
   * letter. A name cannot end with a hyphen or contain two consecutive hyphens.
   */
  clusterName: string;
  /** The compute and memory capacity of the nodes in the cluster. */
  nodeType: string;
  /** A description of the cluster. */
  description?: string;
  /**
   * The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node
   * cluster, without any read replicas. For additional fault tolerance, you can create a multiple
   * node cluster with one or more read replicas. To do this, set ReplicationFactor to a number
   * between 3 (one primary and two read replicas) and 10 (one primary and nine read replicas). If
   * the AvailabilityZones parameter is provided, its length must equal the ReplicationFactor.
   * Amazon Web Services recommends that you have at least two read replicas per cluster.
   */
  replicationFactor: number;
  /**
   * The Availability Zones (AZs) in which the cluster nodes will reside after the cluster has been
   * created or updated. If provided, the length of this list must equal the ReplicationFactor
   * parameter. If you omit this parameter, DAX will spread the nodes across Availability Zones for
   * the highest availability.
   */
  availabilityZones?: string[];
  /**
   * The name of the subnet group to be used for the replication group. DAX clusters can only run in
   * an Amazon VPC environment. All of the subnets that you specify in a subnet group must exist in
   * the same VPC.
   */
  subnetGroupName?: string;
  /**
   * A list of security group IDs to be assigned to each node in the DAX cluster. (Each of the
   * security group ID is system-generated.) If this parameter is not specified, DAX assigns the
   * default VPC security group to each node.
   */
  securityGroupIds?: string[];
  /**
   * Specifies the weekly time range during which maintenance on the DAX cluster is performed. It is
   * specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum
   * maintenance window is a 60 minute period. Valid values for ddd are: sun mon tue wed thu fri sat
   * Example: sun:05:00-sun:09:00 If you don't specify a preferred maintenance window when you
   * create or modify a cache cluster, DAX assigns a 60-minute maintenance window on a randomly
   * selected day of the week.
   */
  preferredMaintenanceWindow?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications will be sent. The
   * Amazon SNS topic owner must be same as the DAX cluster owner.
   */
  notificationTopicArn?: string;
  /**
   * A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume
   * this role and use the role's permissions to access DynamoDB on your behalf.
   */
  iamRoleArn: string;
  /** The parameter group to be associated with the DAX cluster. */
  parameterGroupName?: string;
  /** A set of tags to associate with the DAX cluster. */
  tags?: DaxTag[];
  sseSpecification?: DaxSseSpecification;
  /**
   * The type of encryption the cluster's endpoint should support. Values are: NONE for no
   * encryption TLS for Transport Layer Security
   */
  clusterEndpointEncryptionType?: ClusterEndpointEncryptionTypeCreateClusterRequest;
  /**
   * Specifies the IP protocol(s) the cluster uses for network communications. Values are: ipv4 -
   * The cluster is accessible only through IPv4 addresses ipv6 - The cluster is accessible only
   * through IPv6 addresses dual_stack - The cluster is accessible through both IPv4 and IPv6
   * addresses. If no explicit NetworkType is provided, the network type is derived based on the
   * subnet group's configuration.
   */
  networkType?: NetworkTypeCreateClusterRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterRequestSchema: Schema<CreateClusterRequest> = s.object<CreateClusterRequest>(
  {
    clusterName: s.string(),
    nodeType: s.string(),
    description: s.optional(s.string()),
    replicationFactor: s.int(),
    availabilityZones: s.optional(s.array(s.string())),
    subnetGroupName: s.optional(s.string()),
    securityGroupIds: s.optional(s.array(s.string())),
    preferredMaintenanceWindow: s.optional(s.string()),
    notificationTopicArn: s.optional(s.string()),
    iamRoleArn: s.string(),
    parameterGroupName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => daxTagSchema))),
    sseSpecification: s.optional(s.lazy(() => daxSseSpecificationSchema)),
    clusterEndpointEncryptionType: s.optional(
      s.lazy(() => clusterEndpointEncryptionTypeCreateClusterRequestSchema),
    ),
    networkType: s.optional(s.lazy(() => networkTypeCreateClusterRequestSchema)),
    _keysMap: {
      clusterName: "ClusterName",
      nodeType: "NodeType",
      description: "Description",
      replicationFactor: "ReplicationFactor",
      availabilityZones: "AvailabilityZones",
      subnetGroupName: "SubnetGroupName",
      securityGroupIds: "SecurityGroupIds",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      notificationTopicArn: "NotificationTopicArn",
      iamRoleArn: "IamRoleArn",
      parameterGroupName: "ParameterGroupName",
      tags: "Tags",
      sseSpecification: "SSESpecification",
      clusterEndpointEncryptionType: "ClusterEndpointEncryptionType",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
