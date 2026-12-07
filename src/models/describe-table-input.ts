import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTableInput = {
  /**
   * The name of the table to describe. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableInputSchema: Schema<DescribeTableInput> = s.object<DescribeTableInput>(
  {
    tableName: s.string(),
    _keysMap: {
      tableName: "TableName",
    },
  },
  { additionalProperties: s.json() },
);
