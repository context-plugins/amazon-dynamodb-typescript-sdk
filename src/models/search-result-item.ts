import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type SearchResultItem = {
  /**
   * A map of attribute names to AttributeValue objects, representing the projected attributes of
   * the item returned by the vector search.
   */
  item?: Record<string, AttributeValue>;
  /**
   * The similarity score for this item relative to the search vector. The interpretation depends on
   * the distance function configured for the vector index.
   */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResultItemSchema: Schema<SearchResultItem> = s.object<SearchResultItem>(
  {
    item: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    score: s.optional(s.float64()),
    _keysMap: {
      item: "Item",
      score: "Score",
    },
  },
  { additionalProperties: s.json() },
);
