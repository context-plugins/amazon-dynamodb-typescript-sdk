import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importTableDescriptionSchema, type ImportTableDescription } from "./import-table-description.js";

export type DescribeImportOutput = {
  importTableDescription: ImportTableDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportOutputSchema: Schema<DescribeImportOutput> = s.object<DescribeImportOutput>(
  {
    importTableDescription: importTableDescriptionSchema,
    _keysMap: {
      importTableDescription: "ImportTableDescription",
    },
  },
  { additionalProperties: s.json() },
);
