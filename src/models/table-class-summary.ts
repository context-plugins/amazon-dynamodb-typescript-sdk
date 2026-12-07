import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableClassSchema, type TableClass } from "./table-class.js";

export type TableClassSummary = {
  /**
   * The table class of the specified table. Valid values are STANDARD and
   * STANDARD_INFREQUENT_ACCESS.
   */
  tableClass?: TableClass;
  /** The date and time at which the table class was last updated. */
  lastUpdateDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableClassSummarySchema: Schema<TableClassSummary> = s.object<TableClassSummary>(
  {
    tableClass: s.optional(s.lazy(() => tableClassSchema)),
    lastUpdateDateTime: s.optional(s.dateTime()),
    _keysMap: {
      tableClass: "TableClass",
      lastUpdateDateTime: "LastUpdateDateTime",
    },
  },
  { additionalProperties: s.json() },
);
