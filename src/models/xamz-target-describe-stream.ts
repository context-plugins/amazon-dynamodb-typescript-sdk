import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeStream = {
  DynamoDbStreams20120810DescribeStream: "DynamoDBStreams_20120810.DescribeStream",
} as const;
export type XAmzTargetDescribeStream =
  | (typeof XAmzTargetDescribeStream)[keyof typeof XAmzTargetDescribeStream]
  | (string & {});

export const xAmzTargetDescribeStreamSchema: EnumSchema<XAmzTargetDescribeStream> =
  s.enumOf<XAmzTargetDescribeStream>(XAmzTargetDescribeStream);
