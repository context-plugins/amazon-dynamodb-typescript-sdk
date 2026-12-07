import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSubnetGroup = {
  AmazonDaxv3DeleteSubnetGroup: "AmazonDAXV3.DeleteSubnetGroup",
} as const;
export type XAmzTargetDeleteSubnetGroup =
  | (typeof XAmzTargetDeleteSubnetGroup)[keyof typeof XAmzTargetDeleteSubnetGroup]
  | (string & {});

export const xAmzTargetDeleteSubnetGroupSchema: EnumSchema<XAmzTargetDeleteSubnetGroup> =
  s.enumOf<XAmzTargetDeleteSubnetGroup>(XAmzTargetDeleteSubnetGroup);
