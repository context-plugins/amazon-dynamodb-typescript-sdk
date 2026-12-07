import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The table class of the new table. Valid values are STANDARD and STANDARD_INFREQUENT_ACCESS. */
export const TableClassAmazonDynamoDbTablesApi = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type TableClassAmazonDynamoDbTablesApi =
  | (typeof TableClassAmazonDynamoDbTablesApi)[keyof typeof TableClassAmazonDynamoDbTablesApi]
  | (string & {});

export const tableClassAmazonDynamoDbTablesApiSchema: EnumSchema<TableClassAmazonDynamoDbTablesApi> =
  s.enumOf<TableClassAmazonDynamoDbTablesApi>(TableClassAmazonDynamoDbTablesApi);
