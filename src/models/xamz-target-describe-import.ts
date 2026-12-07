import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImport = {
  DynamoDb20120810DescribeImport: "DynamoDB_20120810.DescribeImport",
} as const;
export type XAmzTargetDescribeImport =
  | (typeof XAmzTargetDescribeImport)[keyof typeof XAmzTargetDescribeImport]
  | (string & {});

export const xAmzTargetDescribeImportSchema: EnumSchema<XAmzTargetDescribeImport> =
  s.enumOf<XAmzTargetDescribeImport>(XAmzTargetDescribeImport);
