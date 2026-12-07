import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTableReplicaAutoScaling = {
  DynamoDb20120810DescribeTableReplicaAutoScaling: "DynamoDB_20120810.DescribeTableReplicaAutoScaling",
} as const;
export type XAmzTargetDescribeTableReplicaAutoScaling =
  | (typeof XAmzTargetDescribeTableReplicaAutoScaling)[keyof typeof XAmzTargetDescribeTableReplicaAutoScaling]
  | (string & {});

export const xAmzTargetDescribeTableReplicaAutoScalingSchema: EnumSchema<XAmzTargetDescribeTableReplicaAutoScaling> =
  s.enumOf<XAmzTargetDescribeTableReplicaAutoScaling>(XAmzTargetDescribeTableReplicaAutoScaling);
