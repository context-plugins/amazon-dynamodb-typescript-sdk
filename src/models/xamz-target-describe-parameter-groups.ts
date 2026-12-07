import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeParameterGroups = {
  AmazonDaxv3DescribeParameterGroups: "AmazonDAXV3.DescribeParameterGroups",
} as const;
export type XAmzTargetDescribeParameterGroups =
  | (typeof XAmzTargetDescribeParameterGroups)[keyof typeof XAmzTargetDescribeParameterGroups]
  | (string & {});

export const xAmzTargetDescribeParameterGroupsSchema: EnumSchema<XAmzTargetDescribeParameterGroups> =
  s.enumOf<XAmzTargetDescribeParameterGroups>(XAmzTargetDescribeParameterGroups);
