import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tableClassTableClassSummarySchema,
  type TableClassTableClassSummary,
} from "./table-class-table-class-summary.js";

export type TableClassSummaryAmazonDynamoDbTablesApi = {
  /**
   * The table class of the specified table. Valid values are STANDARD and
   * STANDARD_INFREQUENT_ACCESS.
   */
  tableClass?: TableClassTableClassSummary;
  /** The date and time at which the table class was last updated. */
  lastUpdateDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableClassSummaryAmazonDynamoDbTablesApiSchema: Schema<TableClassSummaryAmazonDynamoDbTablesApi> =
  s.object<TableClassSummaryAmazonDynamoDbTablesApi>(
    {
      tableClass: s.optional(s.lazy(() => tableClassTableClassSummarySchema)),
      lastUpdateDateTime: s.optional(s.dateTime()),
      _keysMap: {
        tableClass: "TableClass",
        lastUpdateDateTime: "LastUpdateDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
