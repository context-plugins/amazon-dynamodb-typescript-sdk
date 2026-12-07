import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSummarySchema, type ImportSummary } from "./import-summary.js";

export type ListImportsOutput = {
  /** A list of ImportSummary objects. */
  importSummaryList?: ImportSummary[];
  /**
   * If this value is returned, there are additional results to be displayed. To retrieve them, call
   * ListImports again, with NextToken set to this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsOutputSchema: Schema<ListImportsOutput> = s.object<ListImportsOutput>(
  {
    importSummaryList: s.optional(s.array(s.lazy(() => importSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      importSummaryList: "ImportSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
