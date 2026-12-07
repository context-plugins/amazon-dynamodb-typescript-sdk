import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the bulk operation. */
export const BulkOperationStatusBulkOperationSummary = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type BulkOperationStatusBulkOperationSummary =
  | (typeof BulkOperationStatusBulkOperationSummary)[keyof typeof BulkOperationStatusBulkOperationSummary]
  | (string & {});

export const bulkOperationStatusBulkOperationSummarySchema: EnumSchema<BulkOperationStatusBulkOperationSummary> =
  s.enumOf<BulkOperationStatusBulkOperationSummary>(BulkOperationStatusBulkOperationSummary);
