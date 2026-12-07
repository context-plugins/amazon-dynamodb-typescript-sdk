import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED. */
export const ExportStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type ExportStatus = (typeof ExportStatus)[keyof typeof ExportStatus] | (string & {});

export const exportStatusSchema: EnumSchema<ExportStatus> = s.enumOf<ExportStatus>(ExportStatus);
