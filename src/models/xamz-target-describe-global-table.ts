import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGlobalTable = {
  DynamoDb20120810DescribeGlobalTable: "DynamoDB_20120810.DescribeGlobalTable",
} as const;
export type XAmzTargetDescribeGlobalTable =
  | (typeof XAmzTargetDescribeGlobalTable)[keyof typeof XAmzTargetDescribeGlobalTable]
  | (string & {});

export const xAmzTargetDescribeGlobalTableSchema: EnumSchema<XAmzTargetDescribeGlobalTable> =
  s.enumOf<XAmzTargetDescribeGlobalTable>(XAmzTargetDescribeGlobalTable);
