import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBulkOperation = {
  DynamoDb20120810DescribeBulkOperation: "DynamoDB_20120810.DescribeBulkOperation",
} as const;
export type XAmzTargetDescribeBulkOperation =
  | (typeof XAmzTargetDescribeBulkOperation)[keyof typeof XAmzTargetDescribeBulkOperation]
  | (string & {});

export const xAmzTargetDescribeBulkOperationSchema: EnumSchema<XAmzTargetDescribeBulkOperation> =
  s.enumOf<XAmzTargetDescribeBulkOperation>(XAmzTargetDescribeBulkOperation);
