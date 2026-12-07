import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchSchemaElementTypeSchema, type SearchSchemaElementType } from "./search-schema-element-type.js";

export type SearchSchemaElement = {
  /** The name of the attribute. */
  attributeName: string;
  /**
   * The role of the attribute in the search schema. Valid values: HASH - A partition key that
   * partitions the vector index for independent scaling. When specified, you must provide this
   * attribute's value in the SearchConditionExpression. INLINE_FILTER - An attribute projected into
   * the vector index for filtering at the storage layer during search. Inline filters are optional
   * in the SearchConditionExpression.
   */
  searchSchemaElementType: SearchSchemaElementType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSchemaElementSchema: Schema<SearchSchemaElement> = s.object<SearchSchemaElement>(
  {
    attributeName: s.string(),
    searchSchemaElementType: searchSchemaElementTypeSchema,
    _keysMap: {
      attributeName: "AttributeName",
      searchSchemaElementType: "SearchSchemaElementType",
    },
  },
  { additionalProperties: s.json() },
);
