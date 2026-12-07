import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateKinesisStreamingDestination = {
  DynamoDb20120810UpdateKinesisStreamingDestination: "DynamoDB_20120810.UpdateKinesisStreamingDestination",
} as const;
export type XAmzTargetUpdateKinesisStreamingDestination =
  | (typeof XAmzTargetUpdateKinesisStreamingDestination)[keyof typeof XAmzTargetUpdateKinesisStreamingDestination]
  | (string & {});

export const xAmzTargetUpdateKinesisStreamingDestinationSchema: EnumSchema<XAmzTargetUpdateKinesisStreamingDestination> =
  s.enumOf<XAmzTargetUpdateKinesisStreamingDestination>(XAmzTargetUpdateKinesisStreamingDestination);
