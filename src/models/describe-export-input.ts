import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeExportInput = {
  /** The Amazon Resource Name (ARN) associated with the export. */
  exportArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportInputSchema: Schema<DescribeExportInput> = s.object<DescribeExportInput>(
  {
    exportArn: s.string(),
    _keysMap: {
      exportArn: "ExportArn",
    },
  },
  { additionalProperties: s.json() },
);
