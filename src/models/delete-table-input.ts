import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTableInput = {
  /**
   * The name of the table to delete. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTableInputSchema: Schema<DeleteTableInput> = s.object<DeleteTableInput>(
  {
    tableName: s.string(),
    _keysMap: {
      tableName: "TableName",
    },
  },
  { additionalProperties: s.json() },
);
