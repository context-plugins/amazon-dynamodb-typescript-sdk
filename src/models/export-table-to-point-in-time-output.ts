import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportDescriptionSchema, type ExportDescription } from "./export-description.js";

export type ExportTableToPointInTimeOutput = {
  exportDescription?: ExportDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTableToPointInTimeOutputSchema: Schema<ExportTableToPointInTimeOutput> =
  s.object<ExportTableToPointInTimeOutput>(
    {
      exportDescription: s.optional(s.lazy(() => exportDescriptionSchema)),
      _keysMap: {
        exportDescription: "ExportDescription",
      },
    },
    { additionalProperties: s.json() },
  );
