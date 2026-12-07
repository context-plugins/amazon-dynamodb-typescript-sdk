import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateParameterGroup = {
  AmazonDaxv3UpdateParameterGroup: "AmazonDAXV3.UpdateParameterGroup",
} as const;
export type XAmzTargetUpdateParameterGroup =
  | (typeof XAmzTargetUpdateParameterGroup)[keyof typeof XAmzTargetUpdateParameterGroup]
  | (string & {});

export const xAmzTargetUpdateParameterGroupSchema: EnumSchema<XAmzTargetUpdateParameterGroup> =
  s.enumOf<XAmzTargetUpdateParameterGroup>(XAmzTargetUpdateParameterGroup);
