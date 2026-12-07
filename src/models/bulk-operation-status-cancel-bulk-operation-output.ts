import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status returned after DynamoDB accepts the cancellation request. This value is CANCELLING.
 * Use DescribeBulkOperation to determine when the operation reaches CANCELLED.
 */
export const BulkOperationStatusCancelBulkOperationOutput = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type BulkOperationStatusCancelBulkOperationOutput =
  | (typeof BulkOperationStatusCancelBulkOperationOutput)[keyof typeof BulkOperationStatusCancelBulkOperationOutput]
  | (string & {});

export const bulkOperationStatusCancelBulkOperationOutputSchema: EnumSchema<BulkOperationStatusCancelBulkOperationOutput> =
  s.enumOf<BulkOperationStatusCancelBulkOperationOutput>(BulkOperationStatusCancelBulkOperationOutput);
