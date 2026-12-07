import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationStatusKinesisStreamingDestinationOutputSchema,
  type DestinationStatusKinesisStreamingDestinationOutput,
} from "./destination-status-kinesis-streaming-destination-output.js";
import {
  enableKinesisStreamingConfigurationSchema,
  type EnableKinesisStreamingConfiguration,
} from "./enable-kinesis-streaming-configuration.js";

export type KinesisStreamingDestinationOutput = {
  /** The name of the table being modified. */
  tableName?: string;
  /** The ARN for the specific Kinesis data stream. */
  streamArn?: string;
  /** The current status of the replication. */
  destinationStatus?: DestinationStatusKinesisStreamingDestinationOutput;
  enableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisStreamingDestinationOutputSchema: Schema<KinesisStreamingDestinationOutput> =
  s.object<KinesisStreamingDestinationOutput>(
    {
      tableName: s.optional(s.string()),
      streamArn: s.optional(s.string()),
      destinationStatus: s.optional(s.lazy(() => destinationStatusKinesisStreamingDestinationOutputSchema)),
      enableKinesisStreamingConfiguration: s.optional(
        s.lazy(() => enableKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        streamArn: "StreamArn",
        destinationStatus: "DestinationStatus",
        enableKinesisStreamingConfiguration: "EnableKinesisStreamingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
