import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeParameters = {
  AmazonDaxv3DescribeParameters: "AmazonDAXV3.DescribeParameters",
} as const;
export type XAmzTargetDescribeParameters =
  | (typeof XAmzTargetDescribeParameters)[keyof typeof XAmzTargetDescribeParameters]
  | (string & {});

export const xAmzTargetDescribeParametersSchema: EnumSchema<XAmzTargetDescribeParameters> =
  s.enumOf<XAmzTargetDescribeParameters>(XAmzTargetDescribeParameters);
