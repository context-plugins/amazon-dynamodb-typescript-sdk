import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExport = {
  DynamoDb20120810DescribeExport: "DynamoDB_20120810.DescribeExport",
} as const;
export type XAmzTargetDescribeExport =
  | (typeof XAmzTargetDescribeExport)[keyof typeof XAmzTargetDescribeExport]
  | (string & {});

export const xAmzTargetDescribeExportSchema: EnumSchema<XAmzTargetDescribeExport> =
  s.enumOf<XAmzTargetDescribeExport>(XAmzTargetDescribeExport);
