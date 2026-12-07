import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeImportInput = {
  /** The Amazon Resource Name (ARN) associated with the table you're importing to. */
  importArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportInputSchema: Schema<DescribeImportInput> = s.object<DescribeImportInput>(
  {
    importArn: s.string(),
    _keysMap: {
      importArn: "ImportArn",
    },
  },
  { additionalProperties: s.json() },
);
