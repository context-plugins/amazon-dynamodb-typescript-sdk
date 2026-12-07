import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStreamsInput = {
  /**
   * If this parameter is provided, then only the streams associated with this table name are
   * returned.
   */
  tableName?: string;
  /** The maximum number of streams to return. The upper limit is 100. */
  limit?: number;
  /**
   * The ARN (Amazon Resource Name) of the first item that this operation will evaluate. Use the
   * value that was returned for LastEvaluatedStreamArn in the previous operation.
   */
  exclusiveStartStreamArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsInputSchema: Schema<ListStreamsInput> = s.object<ListStreamsInput>(
  {
    tableName: s.optional(s.string()),
    limit: s.optional(s.int()),
    exclusiveStartStreamArn: s.optional(s.string()),
    _keysMap: {
      tableName: "TableName",
      limit: "Limit",
      exclusiveStartStreamArn: "ExclusiveStartStreamArn",
    },
  },
  { additionalProperties: s.json() },
);
