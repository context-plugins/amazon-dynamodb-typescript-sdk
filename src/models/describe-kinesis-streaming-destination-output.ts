import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kinesisDataStreamDestinationSchema,
  type KinesisDataStreamDestination,
} from "./kinesis-data-stream-destination.js";

export type DescribeKinesisStreamingDestinationOutput = {
  /** The name of the table being described. */
  tableName?: string;
  /** The list of replica structures for the table being described. */
  kinesisDataStreamDestinations?: KinesisDataStreamDestination[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeKinesisStreamingDestinationOutputSchema: Schema<DescribeKinesisStreamingDestinationOutput> =
  s.object<DescribeKinesisStreamingDestinationOutput>(
    {
      tableName: s.optional(s.string()),
      kinesisDataStreamDestinations: s.optional(s.array(s.lazy(() => kinesisDataStreamDestinationSchema))),
      _keysMap: {
        tableName: "TableName",
        kinesisDataStreamDestinations: "KinesisDataStreamDestinations",
      },
    },
    { additionalProperties: s.json() },
  );
