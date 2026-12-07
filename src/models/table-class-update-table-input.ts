import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The table class of the table to be updated. Valid values are STANDARD and
 * STANDARD_INFREQUENT_ACCESS.
 */
export const TableClassUpdateTableInput = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type TableClassUpdateTableInput =
  | (typeof TableClassUpdateTableInput)[keyof typeof TableClassUpdateTableInput]
  | (string & {});

export const tableClassUpdateTableInputSchema: EnumSchema<TableClassUpdateTableInput> =
  s.enumOf<TableClassUpdateTableInput>(TableClassUpdateTableInput);
