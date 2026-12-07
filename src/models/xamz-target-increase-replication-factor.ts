import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetIncreaseReplicationFactor = {
  AmazonDaxv3IncreaseReplicationFactor: "AmazonDAXV3.IncreaseReplicationFactor",
} as const;
export type XAmzTargetIncreaseReplicationFactor =
  | (typeof XAmzTargetIncreaseReplicationFactor)[keyof typeof XAmzTargetIncreaseReplicationFactor]
  | (string & {});

export const xAmzTargetIncreaseReplicationFactorSchema: EnumSchema<XAmzTargetIncreaseReplicationFactor> =
  s.enumOf<XAmzTargetIncreaseReplicationFactor>(XAmzTargetIncreaseReplicationFactor);
