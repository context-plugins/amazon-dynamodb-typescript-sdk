import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The role of the attribute in the search schema. Valid values: HASH - A partition key that
 * partitions the vector index for independent scaling. When specified, you must provide this
 * attribute's value in the SearchConditionExpression. INLINE_FILTER - An attribute projected into
 * the vector index for filtering at the storage layer during search. Inline filters are optional in
 * the SearchConditionExpression.
 */
export const SearchSchemaElementType = {
  Hash: "HASH",
  InlineFilter: "INLINE_FILTER",
} as const;
export type SearchSchemaElementType =
  | (typeof SearchSchemaElementType)[keyof typeof SearchSchemaElementType]
  | (string & {});

export const searchSchemaElementTypeSchema: EnumSchema<SearchSchemaElementType> =
  s.enumOf<SearchSchemaElementType>(SearchSchemaElementType);
