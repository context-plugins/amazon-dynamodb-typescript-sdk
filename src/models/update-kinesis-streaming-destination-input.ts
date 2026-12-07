import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateKinesisStreamingConfigurationSchema,
  type UpdateKinesisStreamingConfiguration,
} from "./update-kinesis-streaming-configuration.js";

export type UpdateKinesisStreamingDestinationInput = {
  /**
   * The table name for the Kinesis streaming destination input. You can also provide the ARN of the
   * table in this parameter.
   */
  tableName: string;
  /** The Amazon Resource Name (ARN) for the Kinesis stream input. */
  streamArn: string;
  updateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateKinesisStreamingDestinationInputSchema: Schema<UpdateKinesisStreamingDestinationInput> =
  s.object<UpdateKinesisStreamingDestinationInput>(
    {
      tableName: s.string(),
      streamArn: s.string(),
      updateKinesisStreamingConfiguration: s.optional(
        s.lazy(() => updateKinesisStreamingConfigurationSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        streamArn: "StreamArn",
        updateKinesisStreamingConfiguration: "UpdateKinesisStreamingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
