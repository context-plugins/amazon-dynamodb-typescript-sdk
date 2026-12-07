import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTable = {
  DynamoDb20120810DescribeTable: "DynamoDB_20120810.DescribeTable",
} as const;
export type XAmzTargetDescribeTable =
  | (typeof XAmzTargetDescribeTable)[keyof typeof XAmzTargetDescribeTable]
  | (string & {});

export const xAmzTargetDescribeTableSchema: EnumSchema<XAmzTargetDescribeTable> =
  s.enumOf<XAmzTargetDescribeTable>(XAmzTargetDescribeTable);
