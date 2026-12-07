import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBulkOperationInput = {
  /** The Amazon Resource Name (ARN) of the bulk operation to describe. */
  bulkOperationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBulkOperationInputSchema: Schema<DescribeBulkOperationInput> =
  s.object<DescribeBulkOperationInput>(
    {
      bulkOperationArn: s.string(),
      _keysMap: {
        bulkOperationArn: "BulkOperationArn",
      },
    },
    { additionalProperties: s.json() },
  );
