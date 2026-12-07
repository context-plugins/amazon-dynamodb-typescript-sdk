import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEndpoints = {
  DynamoDb20120810DescribeEndpoints: "DynamoDB_20120810.DescribeEndpoints",
} as const;
export type XAmzTargetDescribeEndpoints =
  | (typeof XAmzTargetDescribeEndpoints)[keyof typeof XAmzTargetDescribeEndpoints]
  | (string & {});

export const xAmzTargetDescribeEndpointsSchema: EnumSchema<XAmzTargetDescribeEndpoints> =
  s.enumOf<XAmzTargetDescribeEndpoints>(XAmzTargetDescribeEndpoints);
