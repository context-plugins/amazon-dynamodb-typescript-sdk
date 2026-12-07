import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTableReplicaAutoScalingInput = {
  /**
   * The name of the table. You can also provide the Amazon Resource Name (ARN) of the table in this
   * parameter.
   */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableReplicaAutoScalingInputSchema: Schema<DescribeTableReplicaAutoScalingInput> =
  s.object<DescribeTableReplicaAutoScalingInput>(
    {
      tableName: s.string(),
      _keysMap: {
        tableName: "TableName",
      },
    },
    { additionalProperties: s.json() },
  );
