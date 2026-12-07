import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkOperationStatusSchema, type BulkOperationStatus } from "./bulk-operation-status.js";
import {
  bulkOperationTableDetailSchema,
  type BulkOperationTableDetail,
} from "./bulk-operation-table-detail.js";
import { bulkOperationUsageSchema, type BulkOperationUsage } from "./bulk-operation-usage.js";
import { inputS3ConfigurationSchema, type InputS3Configuration } from "./input-s3-configuration.js";
import { outputS3ConfigurationSchema, type OutputS3Configuration } from "./output-s3-configuration.js";
import { performanceTierSchema, type PerformanceTier } from "./performance-tier.js";

export type BulkOperationDescription = {
  /** The Amazon Resource Name (ARN) of the bulk operation. */
  bulkOperationArn?: string;
  /**
   * The current status of the bulk operation can be one of the following values: IN_PROGRESS
   * DynamoDB is processing the input. COMPLETED The bulk operation finished without parsing or
   * validation errors. Condition-check failures do not cause the operation to complete with errors.
   * COMPLETED_WITH_ERRORS The bulk operation finished, but DynamoDB couldn't process at least one
   * input item because of a parsing or validation error. When you enable ERROR output, DynamoDB
   * writes the details to the configured Amazon S3 output location. CANCELLING DynamoDB accepted a
   * cancellation request and is stopping the op
   */
  bulkOperationStatus?: BulkOperationStatus;
  /** A list containing identifying information for the table targeted by the bulk operation. */
  tableDetails?: BulkOperationTableDetail[];
  /** The idempotency token associated with the start request. */
  clientToken?: string;
  inputS3Configuration?: InputS3Configuration;
  outputS3Configuration?: OutputS3Configuration;
  /** The time when DynamoDB accepted the start request. */
  startTime?: Date;
  /**
   * The time when the operation reached a terminal status. DynamoDB omits this value while the
   * operation remains in progress.
   */
  endTime?: Date;
  /**
   * The number of input items that DynamoDB has processed. This count includes successful writes,
   * parsing or validation failures, and condition-check failures.
   */
  processedItemCount?: number;
  /** The number of bytes that DynamoDB has read from the Amazon S3 input objects. */
  processedInputBytes?: number;
  /**
   * The total size, in bytes, of the Amazon S3 input objects. DynamoDB omits this value until the
   * initial input-size calculation completes.
   */
  totalInputBytes?: number;
  /** Usage information for the table and its indexes. */
  bulkOperationUsage?: BulkOperationUsage[];
  /**
   * The number of processed input items that failed because of parsing or validation errors. This
   * count is included in ProcessedItemCount. Condition-check failures do not increase this count.
   */
  failedItemCount?: number;
  /**
   * A code that identifies why the bulk operation failed or was cancelled. DynamoDB returns this
   * value only when BulkOperationStatus is FAILED or CANCELLED.
   */
  failureCode?: string;
  /**
   * A message that describes why the bulk operation failed or was cancelled. DynamoDB returns this
   * value only when BulkOperationStatus is FAILED or CANCELLED.
   */
  failureMessage?: string;
  /** The maximum write request unit rate configured for the bulk operation. */
  maxWriteRequestUnits?: number;
  /**
   * The performance tier selected for the bulk operation. Valid values are STANDARD and
   * ACCELERATED. If the start request omitted this value, DynamoDB uses STANDARD.
   */
  performanceTier?: PerformanceTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationDescriptionSchema: Schema<BulkOperationDescription> =
  s.object<BulkOperationDescription>(
    {
      bulkOperationArn: s.optional(s.string()),
      bulkOperationStatus: s.optional(s.lazy(() => bulkOperationStatusSchema)),
      tableDetails: s.optional(s.array(s.lazy(() => bulkOperationTableDetailSchema))),
      clientToken: s.optional(s.string()),
      inputS3Configuration: s.optional(s.lazy(() => inputS3ConfigurationSchema)),
      outputS3Configuration: s.optional(s.lazy(() => outputS3ConfigurationSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      processedItemCount: s.optional(s.int()),
      processedInputBytes: s.optional(s.int()),
      totalInputBytes: s.optional(s.int()),
      bulkOperationUsage: s.optional(s.array(s.lazy(() => bulkOperationUsageSchema))),
      failedItemCount: s.optional(s.int()),
      failureCode: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      maxWriteRequestUnits: s.optional(s.int()),
      performanceTier: s.optional(s.lazy(() => performanceTierSchema)),
      _keysMap: {
        bulkOperationArn: "BulkOperationArn",
        bulkOperationStatus: "BulkOperationStatus",
        tableDetails: "TableDetails",
        clientToken: "ClientToken",
        inputS3Configuration: "InputS3Configuration",
        outputS3Configuration: "OutputS3Configuration",
        startTime: "StartTime",
        endTime: "EndTime",
        processedItemCount: "ProcessedItemCount",
        processedInputBytes: "ProcessedInputBytes",
        totalInputBytes: "TotalInputBytes",
        bulkOperationUsage: "BulkOperationUsage",
        failedItemCount: "FailedItemCount",
        failureCode: "FailureCode",
        failureMessage: "FailureMessage",
        maxWriteRequestUnits: "MaxWriteRequestUnits",
        performanceTier: "PerformanceTier",
      },
    },
    { additionalProperties: s.json() },
  );
