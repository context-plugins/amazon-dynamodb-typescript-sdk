import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportDescriptionSchema, type ExportDescription } from "./export-description.js";

export type DescribeExportOutput = {
  exportDescription?: ExportDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportOutputSchema: Schema<DescribeExportOutput> = s.object<DescribeExportOutput>(
  {
    exportDescription: s.optional(s.lazy(() => exportDescriptionSchema)),
    _keysMap: {
      exportDescription: "ExportDescription",
    },
  },
  { additionalProperties: s.json() },
);
