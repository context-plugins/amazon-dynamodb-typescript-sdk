import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the Region: CREATING - The Region is being created. UPDATING - The Region is
 * being updated. DELETING - The Region is being deleted. ACTIVE - The Region is ready for use.
 */
export const ReplicaStatusReplicaSettingsDescription = {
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
export type ReplicaStatusReplicaSettingsDescription =
  | (typeof ReplicaStatusReplicaSettingsDescription)[keyof typeof ReplicaStatusReplicaSettingsDescription]
  | (string & {});

export const replicaStatusReplicaSettingsDescriptionSchema: EnumSchema<ReplicaStatusReplicaSettingsDescription> =
  s.enumOf<ReplicaStatusReplicaSettingsDescription>(ReplicaStatusReplicaSettingsDescription);
