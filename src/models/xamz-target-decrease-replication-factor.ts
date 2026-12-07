import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDecreaseReplicationFactor = {
  AmazonDaxv3DecreaseReplicationFactor: "AmazonDAXV3.DecreaseReplicationFactor",
} as const;
export type XAmzTargetDecreaseReplicationFactor =
  | (typeof XAmzTargetDecreaseReplicationFactor)[keyof typeof XAmzTargetDecreaseReplicationFactor]
  | (string & {});

export const xAmzTargetDecreaseReplicationFactorSchema: EnumSchema<XAmzTargetDecreaseReplicationFactor> =
  s.enumOf<XAmzTargetDecreaseReplicationFactor>(XAmzTargetDecreaseReplicationFactor);
