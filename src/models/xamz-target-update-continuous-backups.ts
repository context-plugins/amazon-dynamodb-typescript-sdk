import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContinuousBackups = {
  DynamoDb20120810UpdateContinuousBackups: "DynamoDB_20120810.UpdateContinuousBackups",
} as const;
export type XAmzTargetUpdateContinuousBackups =
  | (typeof XAmzTargetUpdateContinuousBackups)[keyof typeof XAmzTargetUpdateContinuousBackups]
  | (string & {});

export const xAmzTargetUpdateContinuousBackupsSchema: EnumSchema<XAmzTargetUpdateContinuousBackups> =
  s.enumOf<XAmzTargetUpdateContinuousBackups>(XAmzTargetUpdateContinuousBackups);
