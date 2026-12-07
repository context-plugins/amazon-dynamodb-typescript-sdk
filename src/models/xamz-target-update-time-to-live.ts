import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTimeToLive = {
  DynamoDb20120810UpdateTimeToLive: "DynamoDB_20120810.UpdateTimeToLive",
} as const;
export type XAmzTargetUpdateTimeToLive =
  | (typeof XAmzTargetUpdateTimeToLive)[keyof typeof XAmzTargetUpdateTimeToLive]
  | (string & {});

export const xAmzTargetUpdateTimeToLiveSchema: EnumSchema<XAmzTargetUpdateTimeToLive> =
  s.enumOf<XAmzTargetUpdateTimeToLive>(XAmzTargetUpdateTimeToLive);
