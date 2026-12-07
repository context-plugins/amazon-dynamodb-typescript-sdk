import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSubnetGroups = {
  AmazonDaxv3DescribeSubnetGroups: "AmazonDAXV3.DescribeSubnetGroups",
} as const;
export type XAmzTargetDescribeSubnetGroups =
  | (typeof XAmzTargetDescribeSubnetGroups)[keyof typeof XAmzTargetDescribeSubnetGroups]
  | (string & {});

export const xAmzTargetDescribeSubnetGroupsSchema: EnumSchema<XAmzTargetDescribeSubnetGroups> =
  s.enumOf<XAmzTargetDescribeSubnetGroups>(XAmzTargetDescribeSubnetGroups);
