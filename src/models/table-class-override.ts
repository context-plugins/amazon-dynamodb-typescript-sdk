import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Replica-specific table class. If not specified, uses the source table's table class. */
export const TableClassOverride = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type TableClassOverride = (typeof TableClassOverride)[keyof typeof TableClassOverride] | (string & {});

export const tableClassOverrideSchema: EnumSchema<TableClassOverride> =
  s.enumOf<TableClassOverride>(TableClassOverride);
