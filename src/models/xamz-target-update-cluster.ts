import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCluster = {
  AmazonDaxv3UpdateCluster: "AmazonDAXV3.UpdateCluster",
} as const;
export type XAmzTargetUpdateCluster =
  | (typeof XAmzTargetUpdateCluster)[keyof typeof XAmzTargetUpdateCluster]
  | (string & {});

export const xAmzTargetUpdateClusterSchema: EnumSchema<XAmzTargetUpdateCluster> =
  s.enumOf<XAmzTargetUpdateCluster>(XAmzTargetUpdateCluster);
