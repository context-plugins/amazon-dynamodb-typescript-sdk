import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBackup = {
  DynamoDb20120810DescribeBackup: "DynamoDB_20120810.DescribeBackup",
} as const;
export type XAmzTargetDescribeBackup =
  | (typeof XAmzTargetDescribeBackup)[keyof typeof XAmzTargetDescribeBackup]
  | (string & {});

export const xAmzTargetDescribeBackupSchema: EnumSchema<XAmzTargetDescribeBackup> =
  s.enumOf<XAmzTargetDescribeBackup>(XAmzTargetDescribeBackup);
