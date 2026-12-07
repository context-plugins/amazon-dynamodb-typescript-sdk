import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbStreamsKinesisApi = {
  DynamoDb20120810DescribeKinesisStreamingDestination:
    "DynamoDB_20120810.DescribeKinesisStreamingDestination",
} as const;
export type XAmzTargetAmazonDynamoDbStreamsKinesisApi =
  | (typeof XAmzTargetAmazonDynamoDbStreamsKinesisApi)[keyof typeof XAmzTargetAmazonDynamoDbStreamsKinesisApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbStreamsKinesisApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbStreamsKinesisApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbStreamsKinesisApi>(XAmzTargetAmazonDynamoDbStreamsKinesisApi);
