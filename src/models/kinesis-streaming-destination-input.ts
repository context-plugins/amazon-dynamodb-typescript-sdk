import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enableKinesisStreamingConfigurationSchema,
  type EnableKinesisStreamingConfiguration,
} from "./enable-kinesis-streaming-configuration.js";

export type KinesisStreamingDestinationInput = {
  /**
   * The name of the DynamoDB table. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /** The ARN for a Kinesis data stream. */
  streamArn: string;
  enableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisStreamingDestinationInputSchema: Schema<KinesisStreamingDestinationInput> =
  s.object<KinesisStreamingDestinationInput>(
    {
      tableName: s.string(),
      streamArn: s.string(),
      enableKinesisStreamingConfiguration: s.optional(
        s.lazy(() => enableKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        streamArn: "StreamArn",
        enableKinesisStreamingConfiguration: "EnableKinesisStreamingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
