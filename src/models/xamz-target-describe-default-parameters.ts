import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDefaultParameters = {
  AmazonDaxv3DescribeDefaultParameters: "AmazonDAXV3.DescribeDefaultParameters",
} as const;
export type XAmzTargetDescribeDefaultParameters =
  | (typeof XAmzTargetDescribeDefaultParameters)[keyof typeof XAmzTargetDescribeDefaultParameters]
  | (string & {});

export const xAmzTargetDescribeDefaultParametersSchema: EnumSchema<XAmzTargetDescribeDefaultParameters> =
  s.enumOf<XAmzTargetDescribeDefaultParameters>(XAmzTargetDescribeDefaultParameters);
