import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeKinesisStreamingDestinationInput = {
  /**
   * The name of the table being described. You can also provide the Amazon Resource Name (ARN) of
   * the table in this parameter.
   */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeKinesisStreamingDestinationInputSchema: Schema<DescribeKinesisStreamingDestinationInput> =
  s.object<DescribeKinesisStreamingDestinationInput>(
    {
      tableName: s.string(),
      _keysMap: {
        tableName: "TableName",
      },
    },
    { additionalProperties: s.json() },
  );
