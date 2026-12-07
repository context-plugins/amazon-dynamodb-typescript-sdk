import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkOperationSummarySchema, type BulkOperationSummary } from "./bulk-operation-summary.js";

export type ListBulkOperationsOutput = {
  /**
   * A list of bulk operation summaries for the current Amazon Web Services account and Amazon Web
   * Services Region.
   */
  bulkOperationsSummaryList?: BulkOperationSummary[];
  /**
   * If this value is returned, there are additional results to be displayed. To retrieve them, call
   * ListBulkOperations again, with NextToken set to this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBulkOperationsOutputSchema: Schema<ListBulkOperationsOutput> =
  s.object<ListBulkOperationsOutput>(
    {
      bulkOperationsSummaryList: s.optional(s.array(s.lazy(() => bulkOperationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        bulkOperationsSummaryList: "BulkOperationsSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
