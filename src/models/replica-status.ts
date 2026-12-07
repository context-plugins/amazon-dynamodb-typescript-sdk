import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the replica: CREATING - The replica is being created. UPDATING - The replica
 * is being updated. DELETING - The replica is being deleted. ACTIVE - The replica is ready for use.
 * REGION_DISABLED - The replica is inaccessible because the Amazon Web Services Region has been
 * disabled. If the Amazon Web Services Region remains inaccessible for more than 20 hours, DynamoDB
 * will remove this replica from the replication group. The replica will not be deleted and
 * replication will stop from and to this region. INACCESSIBLE_ENCRYPTION_CREDENTIALS - The KMS key
 * used to encrypt the table
 */
export const ReplicaStatus = {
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
export type ReplicaStatus = (typeof ReplicaStatus)[keyof typeof ReplicaStatus] | (string & {});

export const replicaStatusSchema: EnumSchema<ReplicaStatus> = s.enumOf<ReplicaStatus>(ReplicaStatus);
