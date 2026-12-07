import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableKinesisStreamingDestination = {
  DynamoDb20120810DisableKinesisStreamingDestination: "DynamoDB_20120810.DisableKinesisStreamingDestination",
} as const;
export type XAmzTargetDisableKinesisStreamingDestination =
  | (typeof XAmzTargetDisableKinesisStreamingDestination)[keyof typeof XAmzTargetDisableKinesisStreamingDestination]
  | (string & {});

export const xAmzTargetDisableKinesisStreamingDestinationSchema: EnumSchema<XAmzTargetDisableKinesisStreamingDestination> =
  s.enumOf<XAmzTargetDisableKinesisStreamingDestination>(XAmzTargetDisableKinesisStreamingDestination);
