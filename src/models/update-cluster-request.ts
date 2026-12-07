import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateClusterRequest = {
  /** The name of the DAX cluster to be modified. */
  clusterName: string;
  /** A description of the changes being made to the cluster. */
  description?: string;
  /**
   * A range of time when maintenance of DAX cluster software will be performed. For example:
   * sun:01:00-sun:09:00. Cluster maintenance normally takes less than 30 minutes, and is performed
   * automatically within the maintenance window.
   */
  preferredMaintenanceWindow?: string;
  /** The Amazon Resource Name (ARN) that identifies the topic. */
  notificationTopicArn?: string;
  /**
   * The current state of the topic. A value of “active” means that notifications will be sent to
   * the topic. A value of “inactive” means that notifications will not be sent to the topic.
   */
  notificationTopicStatus?: string;
  /** The name of a parameter group for this cluster. */
  parameterGroupName?: string;
  /**
   * A list of user-specified security group IDs to be assigned to each node in the DAX cluster. If
   * this parameter is not specified, DAX assigns the default VPC security group to each node.
   */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateClusterRequestSchema: Schema<UpdateClusterRequest> = s.object<UpdateClusterRequest>(
  {
    clusterName: s.string(),
    description: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    notificationTopicArn: s.optional(s.string()),
    notificationTopicStatus: s.optional(s.string()),
    parameterGroupName: s.optional(s.string()),
    securityGroupIds: s.optional(s.array(s.string())),
    _keysMap: {
      clusterName: "ClusterName",
      description: "Description",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      notificationTopicArn: "NotificationTopicArn",
      notificationTopicStatus: "NotificationTopicStatus",
      parameterGroupName: "ParameterGroupName",
      securityGroupIds: "SecurityGroupIds",
    },
  },
  { additionalProperties: s.json() },
);
