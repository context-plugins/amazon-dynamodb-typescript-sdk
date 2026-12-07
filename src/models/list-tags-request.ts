import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsRequest = {
  /** The name of the DAX resource to which the tags belong. */
  resourceName: string;
  /**
   * An optional token returned from a prior request. Use this token for pagination of results from
   * this action. If this parameter is specified, the response includes only results beyond the
   * token.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsRequestSchema: Schema<ListTagsRequest> = s.object<ListTagsRequest>(
  {
    resourceName: s.string(),
    nextToken: s.optional(s.string()),
    _keysMap: {
      resourceName: "ResourceName",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
