import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSubnetGroup = {
  AmazonDaxv3UpdateSubnetGroup: "AmazonDAXV3.UpdateSubnetGroup",
} as const;
export type XAmzTargetUpdateSubnetGroup =
  | (typeof XAmzTargetUpdateSubnetGroup)[keyof typeof XAmzTargetUpdateSubnetGroup]
  | (string & {});

export const xAmzTargetUpdateSubnetGroupSchema: EnumSchema<XAmzTargetUpdateSubnetGroup> =
  s.enumOf<XAmzTargetUpdateSubnetGroup>(XAmzTargetUpdateSubnetGroup);
