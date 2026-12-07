import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the replica: CREATING - The replica is being created. UPDATING - The replica
 * is being updated. DELETING - The replica is being deleted. ACTIVE - The replica is ready for use.
 */
export const ReplicaStatusReplicaAutoScalingDescription = {
  Creating: "CREATING",
  CreationFailed: "CREATION_FAILED",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  RegionDisabled: "REGION_DISABLED",
  InaccessibleEncryptionCredentials: "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  Archiving: "ARCHIVING",
  Archived: "ARCHIVED",
  ReplicationNotAuthorized: "REPLICATION_NOT_AUTHORIZED",
} as const;
export type ReplicaStatusReplicaAutoScalingDescription =
  | (typeof ReplicaStatusReplicaAutoScalingDescription)[keyof typeof ReplicaStatusReplicaAutoScalingDescription]
  | (string & {});

export const replicaStatusReplicaAutoScalingDescriptionSchema: EnumSchema<ReplicaStatusReplicaAutoScalingDescription> =
  s.enumOf<ReplicaStatusReplicaAutoScalingDescription>(ReplicaStatusReplicaAutoScalingDescription);
