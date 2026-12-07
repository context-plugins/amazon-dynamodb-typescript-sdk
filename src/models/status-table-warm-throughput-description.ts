import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents warm throughput value of the base table. */
export const StatusTableWarmThroughputDescription = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  InaccessibleEncryptionCredentials: "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  Archiving: "ARCHIVING",
  Archived: "ARCHIVED",
  ReplicationNotAuthorized: "REPLICATION_NOT_AUTHORIZED",
} as const;
export type StatusTableWarmThroughputDescription =
  | (typeof StatusTableWarmThroughputDescription)[keyof typeof StatusTableWarmThroughputDescription]
  | (string & {});

export const statusTableWarmThroughputDescriptionSchema: EnumSchema<StatusTableWarmThroughputDescription> =
  s.enumOf<StatusTableWarmThroughputDescription>(StatusTableWarmThroughputDescription);
