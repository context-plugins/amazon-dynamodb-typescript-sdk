import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the bulk operation can be one of the following values: IN_PROGRESS DynamoDB
 * is processing the input. COMPLETED The bulk operation finished without parsing or validation
 * errors. Condition-check failures do not cause the operation to complete with errors.
 * COMPLETED_WITH_ERRORS The bulk operation finished, but DynamoDB couldn't process at least one
 * input item because of a parsing or validation error. When you enable ERROR output, DynamoDB
 * writes the details to the configured Amazon S3 output location. CANCELLING DynamoDB accepted a
 * cancellation request and is stopping the op
 */
export const BulkOperationStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type BulkOperationStatus =
  | (typeof BulkOperationStatus)[keyof typeof BulkOperationStatus]
  | (string & {});

export const bulkOperationStatusSchema: EnumSchema<BulkOperationStatus> =
  s.enumOf<BulkOperationStatus>(BulkOperationStatus);
