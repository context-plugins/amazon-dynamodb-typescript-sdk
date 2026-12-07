import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bulkOperationStatusCancelBulkOperationOutputSchema,
  type BulkOperationStatusCancelBulkOperationOutput,
} from "./bulk-operation-status-cancel-bulk-operation-output.js";

export type CancelBulkOperationOutput = {
  /**
   * The Amazon Resource Name (ARN) of the bulk operation for which DynamoDB accepted the
   * cancellation request.
   */
  bulkOperationArn: string;
  /**
   * The status returned after DynamoDB accepts the cancellation request. This value is CANCELLING.
   * Use DescribeBulkOperation to determine when the operation reaches CANCELLED.
   */
  bulkOperationStatus: BulkOperationStatusCancelBulkOperationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelBulkOperationOutputSchema: Schema<CancelBulkOperationOutput> =
  s.object<CancelBulkOperationOutput>(
    {
      bulkOperationArn: s.string(),
      bulkOperationStatus: bulkOperationStatusCancelBulkOperationOutputSchema,
      _keysMap: {
        bulkOperationArn: "BulkOperationArn",
        bulkOperationStatus: "BulkOperationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
