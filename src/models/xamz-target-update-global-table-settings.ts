import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGlobalTableSettings = {
  DynamoDb20120810UpdateGlobalTableSettings: "DynamoDB_20120810.UpdateGlobalTableSettings",
} as const;
export type XAmzTargetUpdateGlobalTableSettings =
  | (typeof XAmzTargetUpdateGlobalTableSettings)[keyof typeof XAmzTargetUpdateGlobalTableSettings]
  | (string & {});

export const xAmzTargetUpdateGlobalTableSettingsSchema: EnumSchema<XAmzTargetUpdateGlobalTableSettings> =
  s.enumOf<XAmzTargetUpdateGlobalTableSettings>(XAmzTargetUpdateGlobalTableSettings);
