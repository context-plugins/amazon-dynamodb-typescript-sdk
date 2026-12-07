import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daxTagSchema, type DaxTag } from "./dax-tag.js";

export type ListTagsResponse = {
  /** A list of tags currently associated with the DAX cluster. */
  tags?: DaxTag[];
  /**
   * If this value is present, there are additional results to be displayed. To retrieve them, call
   * ListTags again, with NextToken set to this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsResponseSchema: Schema<ListTagsResponse> = s.object<ListTagsResponse>(
  {
    tags: s.optional(s.array(s.lazy(() => daxTagSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tags: "Tags",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
