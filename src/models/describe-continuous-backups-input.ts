import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeContinuousBackupsInput = {
  /**
   * Name of the table for which the customer wants to check the continuous backups and point in
   * time recovery settings. You can also provide the Amazon Resource Name (ARN) of the table in
   * this parameter.
   */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContinuousBackupsInputSchema: Schema<DescribeContinuousBackupsInput> =
  s.object<DescribeContinuousBackupsInput>(
    {
      tableName: s.string(),
      _keysMap: {
        tableName: "TableName",
      },
    },
    { additionalProperties: s.json() },
  );
