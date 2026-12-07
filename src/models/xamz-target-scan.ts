import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetScan = {
  DynamoDb20120810Scan: "DynamoDB_20120810.Scan",
} as const;
export type XAmzTargetScan = (typeof XAmzTargetScan)[keyof typeof XAmzTargetScan] | (string & {});

export const xAmzTargetScanSchema: EnumSchema<XAmzTargetScan> = s.enumOf<XAmzTargetScan>(XAmzTargetScan);
