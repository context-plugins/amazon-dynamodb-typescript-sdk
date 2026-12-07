import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contributorInsightsActionSchema,
  type ContributorInsightsAction,
} from "./contributor-insights-action.js";
import {
  contributorInsightsModeUpdateContributorInsightsInputSchema,
  type ContributorInsightsModeUpdateContributorInsightsInput,
} from "./contributor-insights-mode-update-contributor-insights-input.js";

export type UpdateContributorInsightsInput = {
  /**
   * The name of the table. You can also provide the Amazon Resource Name (ARN) of the table in this
   * parameter.
   */
  tableName: string;
  /** The global secondary index name, if applicable. */
  indexName?: string;
  /** Represents the contributor insights action. */
  contributorInsightsAction: ContributorInsightsAction;
  /**
   * Specifies whether to track all access and throttled events or throttled events only for the
   * DynamoDB table or index.
   */
  contributorInsightsMode?: ContributorInsightsModeUpdateContributorInsightsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContributorInsightsInputSchema: Schema<UpdateContributorInsightsInput> =
  s.object<UpdateContributorInsightsInput>(
    {
      tableName: s.string(),
      indexName: s.optional(s.string()),
      contributorInsightsAction: contributorInsightsActionSchema,
      contributorInsightsMode: s.optional(
        s.lazy(() => contributorInsightsModeUpdateContributorInsightsInputSchema),
      ),
      _keysMap: {
        tableName: "TableName",
        indexName: "IndexName",
        contributorInsightsAction: "ContributorInsightsAction",
        contributorInsightsMode: "ContributorInsightsMode",
      },
    },
    { additionalProperties: s.json() },
  );
