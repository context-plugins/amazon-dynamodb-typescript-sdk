import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the import operation. */
export const ImportStatusImportSummary = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type ImportStatusImportSummary =
  | (typeof ImportStatusImportSummary)[keyof typeof ImportStatusImportSummary]
  | (string & {});

export const importStatusImportSummarySchema: EnumSchema<ImportStatusImportSummary> =
  s.enumOf<ImportStatusImportSummary>(ImportStatusImportSummary);
