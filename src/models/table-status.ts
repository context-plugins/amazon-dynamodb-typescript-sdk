import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the table: CREATING - The table is being created. UPDATING - The table/index
 * configuration is being updated. The table/index remains available for data operations when
 * UPDATING. DELETING - The table is being deleted. ACTIVE - The table is ready for use.
 * INACCESSIBLE_ENCRYPTION_CREDENTIALS - The KMS key used to encrypt the table in inaccessible.
 * Table operations may fail due to failure to use the KMS key. DynamoDB will initiate the table
 * archival process when a table's KMS key remains inaccessible for more than seven days. ARCHIVING
 * - The table is being archived. Operations
 */
export const TableStatus = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  InaccessibleEncryptionCredentials: "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  Archiving: "ARCHIVING",
  Archived: "ARCHIVED",
  ReplicationNotAuthorized: "REPLICATION_NOT_AUTHORIZED",
} as const;
export type TableStatus = (typeof TableStatus)[keyof typeof TableStatus] | (string & {});

export const tableStatusSchema: EnumSchema<TableStatus> = s.enumOf<TableStatus>(TableStatus);
