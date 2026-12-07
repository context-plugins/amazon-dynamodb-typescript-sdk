import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteParameterGroup = {
  AmazonDaxv3DeleteParameterGroup: "AmazonDAXV3.DeleteParameterGroup",
} as const;
export type XAmzTargetDeleteParameterGroup =
  | (typeof XAmzTargetDeleteParameterGroup)[keyof typeof XAmzTargetDeleteParameterGroup]
  | (string & {});

export const xAmzTargetDeleteParameterGroupSchema: EnumSchema<XAmzTargetDeleteParameterGroup> =
  s.enumOf<XAmzTargetDeleteParameterGroup>(XAmzTargetDeleteParameterGroup);
