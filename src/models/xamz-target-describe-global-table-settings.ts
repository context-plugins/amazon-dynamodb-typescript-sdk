import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGlobalTableSettings = {
  DynamoDb20120810DescribeGlobalTableSettings: "DynamoDB_20120810.DescribeGlobalTableSettings",
} as const;
export type XAmzTargetDescribeGlobalTableSettings =
  | (typeof XAmzTargetDescribeGlobalTableSettings)[keyof typeof XAmzTargetDescribeGlobalTableSettings]
  | (string & {});

export const xAmzTargetDescribeGlobalTableSettingsSchema: EnumSchema<XAmzTargetDescribeGlobalTableSettings> =
  s.enumOf<XAmzTargetDescribeGlobalTableSettings>(XAmzTargetDescribeGlobalTableSettings);
