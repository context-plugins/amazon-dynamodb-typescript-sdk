import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTableReplicaAutoScaling = {
  DynamoDb20120810UpdateTableReplicaAutoScaling: "DynamoDB_20120810.UpdateTableReplicaAutoScaling",
} as const;
export type XAmzTargetUpdateTableReplicaAutoScaling =
  | (typeof XAmzTargetUpdateTableReplicaAutoScaling)[keyof typeof XAmzTargetUpdateTableReplicaAutoScaling]
  | (string & {});

export const xAmzTargetUpdateTableReplicaAutoScalingSchema: EnumSchema<XAmzTargetUpdateTableReplicaAutoScaling> =
  s.enumOf<XAmzTargetUpdateTableReplicaAutoScaling>(XAmzTargetUpdateTableReplicaAutoScaling);
