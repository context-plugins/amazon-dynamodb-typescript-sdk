import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportSummarySchema, type ExportSummary } from "./export-summary.js";

export type ListExportsOutput = {
  /** A list of ExportSummary objects. */
  exportSummaries?: ExportSummary[];
  /**
   * If this value is returned, there are additional results to be displayed. To retrieve them, call
   * ListExports again, with NextToken set to this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsOutputSchema: Schema<ListExportsOutput> = s.object<ListExportsOutput>(
  {
    exportSummaries: s.optional(s.array(s.lazy(() => exportSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      exportSummaries: "ExportSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
