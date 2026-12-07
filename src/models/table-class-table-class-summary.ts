import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The table class of the specified table. Valid values are STANDARD and STANDARD_INFREQUENT_ACCESS.
 */
export const TableClassTableClassSummary = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type TableClassTableClassSummary =
  | (typeof TableClassTableClassSummary)[keyof typeof TableClassTableClassSummary]
  | (string & {});

export const tableClassTableClassSummarySchema: EnumSchema<TableClassTableClassSummary> =
  s.enumOf<TableClassTableClassSummary>(TableClassTableClassSummary);
