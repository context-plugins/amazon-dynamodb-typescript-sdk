import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchResultItemSchema, type SearchResultItem } from "./search-result-item.js";
import { vectorCapacitySchema, type VectorCapacity } from "./vector-capacity.js";

export type SearchVectorsOutput = {
  consumedCapacity?: VectorCapacity;
  /**
   * A list of items returned by the vector similarity search, sorted by similarity with the most
   * similar item first. Each item contains the projected attributes and a similarity score.
   */
  searchResults?: SearchResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchVectorsOutputSchema: Schema<SearchVectorsOutput> = s.object<SearchVectorsOutput>(
  {
    consumedCapacity: s.optional(s.lazy(() => vectorCapacitySchema)),
    searchResults: s.optional(s.array(s.lazy(() => searchResultItemSchema))),
    _keysMap: {
      consumedCapacity: "ConsumedCapacity",
      searchResults: "SearchResults",
    },
  },
  { additionalProperties: s.json() },
);
