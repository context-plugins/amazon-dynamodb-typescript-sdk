import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationStatusUpdateKinesisStreamingDestinationOutputSchema,
  type DestinationStatusUpdateKinesisStreamingDestinationOutput,
} from "./destination-status-update-kinesis-streaming-destination-output.js";
import {
  updateKinesisStreamingConfigurationSchema,
  type UpdateKinesisStreamingConfiguration,
} from "./update-kinesis-streaming-configuration.js";

export type UpdateKinesisStreamingDestinationOutput = {
  /** The table name for the Kinesis streaming destination output. */
  tableName?: string;
  /** The ARN for the Kinesis stream input. */
  streamArn?: string;
  /** The status of the attempt to update the Kinesis streaming destination output. */
  destinationStatus?: DestinationStatusUpdateKinesisStreamingDestinationOutput;
  updateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKinesisStreamingDestinationOutputSchema: Schema<UpdateKinesisStreamingDestinationOutput> =
  s.object<UpdateKinesisStreamingDestinationOutput>(
    {
      tableName: s.optional(s.string()),
      streamArn: s.optional(s.string()),
      destinationStatus: s.optional(
        s.lazy(() => destinationStatusUpdateKinesisStreamingDestinationOutputSchema),
      ),
      updateKinesisStreamingConfiguration: s.optional(
        s.lazy(() => updateKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        streamArn: "StreamArn",
        destinationStatus: "DestinationStatus",
        updateKinesisStreamingConfiguration: "UpdateKinesisStreamingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
