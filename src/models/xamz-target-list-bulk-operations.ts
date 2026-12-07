import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBulkOperations = {
  DynamoDb20120810ListBulkOperations: "DynamoDB_20120810.ListBulkOperations",
} as const;
export type XAmzTargetListBulkOperations =
  | (typeof XAmzTargetListBulkOperations)[keyof typeof XAmzTargetListBulkOperations]
  | (string & {});

export const xAmzTargetListBulkOperationsSchema: EnumSchema<XAmzTargetListBulkOperations> =
  s.enumOf<XAmzTargetListBulkOperations>(XAmzTargetListBulkOperations);
