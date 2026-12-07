import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableKinesisStreamingDestination = {
  DynamoDb20120810EnableKinesisStreamingDestination: "DynamoDB_20120810.EnableKinesisStreamingDestination",
} as const;
export type XAmzTargetEnableKinesisStreamingDestination =
  | (typeof XAmzTargetEnableKinesisStreamingDestination)[keyof typeof XAmzTargetEnableKinesisStreamingDestination]
  | (string & {});

export const xAmzTargetEnableKinesisStreamingDestinationSchema: EnumSchema<XAmzTargetEnableKinesisStreamingDestination> =
  s.enumOf<XAmzTargetEnableKinesisStreamingDestination>(XAmzTargetEnableKinesisStreamingDestination);
