import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contributorInsightsSummarySchema,
  type ContributorInsightsSummary,
} from "./contributor-insights-summary.js";

export type ListContributorInsightsOutput = {
  /** A list of ContributorInsightsSummary. */
  contributorInsightsSummaries?: ContributorInsightsSummary[];
  /** A token to go to the next page if there is one. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContributorInsightsOutputSchema: Schema<ListContributorInsightsOutput> =
  s.object<ListContributorInsightsOutput>(
    {
      contributorInsightsSummaries: s.optional(s.array(s.lazy(() => contributorInsightsSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contributorInsightsSummaries: "ContributorInsightsSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
