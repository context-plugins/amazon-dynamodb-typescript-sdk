import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to perform the update. Valid values are PUT (default), DELETE, and ADD. The
 * behavior depends on whether the specified primary key already exists in the table. If an item
 * with the specified Key is found in the table: PUT - Adds the specified attribute to the item. If
 * the attribute already exists, it is replaced by the new value. DELETE - If no value is specified,
 * the attribute and its value are removed from the item. The data type of the specified value must
 * match the existing value's data type. If a set of values is specified, then those values are
 * subtracted from the old set. Fo
 */
export const Action = {
  Add: "ADD",
  Put: "PUT",
  Delete: "DELETE",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
