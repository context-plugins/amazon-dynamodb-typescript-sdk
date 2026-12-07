import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The attributes to be returned in the result. You can retrieve all item attributes, specific item
 * attributes, the count of matching items, or in the case of an index, some or all of the
 * attributes projected into the index. ALL_ATTRIBUTES - Returns all of the item attributes from the
 * specified table or index. If you query a local secondary index, then for each matching item in
 * the index, DynamoDB fetches the entire item from the parent table. If the index is configured to
 * project all item attributes, then all of the data can be obtained from the local secondary index,
 * and no fetching is required
 */
export const Select = {
  AllAttributes: "ALL_ATTRIBUTES",
  AllProjectedAttributes: "ALL_PROJECTED_ATTRIBUTES",
  SpecificAttributes: "SPECIFIC_ATTRIBUTES",
  Count: "COUNT",
} as const;
export type Select = (typeof Select)[keyof typeof Select] | (string & {});

export const selectSchema: EnumSchema<Select> = s.enumOf<Select>(Select);
