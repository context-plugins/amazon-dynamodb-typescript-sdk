import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the global secondary index: CREATING - The global secondary index is being
 * created. UPDATING - The global secondary index is being updated. DELETING - The global secondary
 * index is being deleted. ACTIVE - The global secondary index is ready for use.
 */
export const IndexStatusAmazonDynamoDbGlobalTablesApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type IndexStatusAmazonDynamoDbGlobalTablesApi =
  | (typeof IndexStatusAmazonDynamoDbGlobalTablesApi)[keyof typeof IndexStatusAmazonDynamoDbGlobalTablesApi]
  | (string & {});

export const indexStatusAmazonDynamoDbGlobalTablesApiSchema: EnumSchema<IndexStatusAmazonDynamoDbGlobalTablesApi> =
  s.enumOf<IndexStatusAmazonDynamoDbGlobalTablesApi>(IndexStatusAmazonDynamoDbGlobalTablesApi);
