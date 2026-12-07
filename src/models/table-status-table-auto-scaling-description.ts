import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the table: CREATING - The table is being created. UPDATING - The table is
 * being updated. DELETING - The table is being deleted. ACTIVE - The table is ready for use.
 */
export const TableStatusTableAutoScalingDescription = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  InaccessibleEncryptionCredentials: "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  Archiving: "ARCHIVING",
  Archived: "ARCHIVED",
  ReplicationNotAuthorized: "REPLICATION_NOT_AUTHORIZED",
} as const;
export type TableStatusTableAutoScalingDescription =
  | (typeof TableStatusTableAutoScalingDescription)[keyof typeof TableStatusTableAutoScalingDescription]
  | (string & {});

export const tableStatusTableAutoScalingDescriptionSchema: EnumSchema<TableStatusTableAutoScalingDescription> =
  s.enumOf<TableStatusTableAutoScalingDescription>(TableStatusTableAutoScalingDescription);
