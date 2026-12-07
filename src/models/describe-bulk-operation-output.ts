import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bulkOperationDescriptionSchema,
  type BulkOperationDescription,
} from "./bulk-operation-description.js";

export type DescribeBulkOperationOutput = {
  bulkOperationDescription: BulkOperationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBulkOperationOutputSchema: Schema<DescribeBulkOperationOutput> =
  s.object<DescribeBulkOperationOutput>(
    {
      bulkOperationDescription: bulkOperationDescriptionSchema,
      _keysMap: {
        bulkOperationDescription: "BulkOperationDescription",
      },
    },
    { additionalProperties: s.json() },
  );
