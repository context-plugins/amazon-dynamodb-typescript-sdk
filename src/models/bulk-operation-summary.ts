import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bulkOperationStatusBulkOperationSummarySchema,
  type BulkOperationStatusBulkOperationSummary,
} from "./bulk-operation-status-bulk-operation-summary.js";

export type BulkOperationSummary = {
  /** The Amazon Resource Name (ARN) of the bulk operation. */
  bulkOperationArn: string;
  /** The current status of the bulk operation. */
  bulkOperationStatus: BulkOperationStatusBulkOperationSummary;
  /** The time when DynamoDB accepted the start request. */
  startTime: Date;
  /**
   * The time when the operation reached a terminal status. DynamoDB omits this value while the
   * operation remains in progress.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationSummarySchema: Schema<BulkOperationSummary> = s.object<BulkOperationSummary>(
  {
    bulkOperationArn: s.string(),
    bulkOperationStatus: bulkOperationStatusBulkOperationSummarySchema,
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      bulkOperationArn: "BulkOperationArn",
      bulkOperationStatus: "BulkOperationStatus",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
