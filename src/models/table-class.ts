import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The table class of the specified table. Valid values are STANDARD and STANDARD_INFREQUENT_ACCESS.
 */
export const TableClass = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type TableClass = (typeof TableClass)[keyof typeof TableClass] | (string & {});

export const tableClassSchema: EnumSchema<TableClass> = s.enumOf<TableClass>(TableClass);
