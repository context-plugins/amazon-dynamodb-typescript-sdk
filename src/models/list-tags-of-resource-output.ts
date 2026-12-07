import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsOfResourceOutput = {
  /** The tags currently associated with the Amazon DynamoDB resource. */
  tags?: Tag[];
  /**
   * If this value is returned, there are additional results to be displayed. To retrieve them, call
   * ListTagsOfResource again, with NextToken set to this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsOfResourceOutputSchema: Schema<ListTagsOfResourceOutput> =
  s.object<ListTagsOfResourceOutput>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        tags: "Tags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
