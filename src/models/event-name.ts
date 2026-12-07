import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data modification that was performed on the DynamoDB table: INSERT - a new item was
 * added to the table. MODIFY - one or more of an existing item's attributes were modified. REMOVE -
 * the item was deleted from the table
 */
export const EventName = {
  Insert: "INSERT",
  Modify: "MODIFY",
  Remove: "REMOVE",
} as const;
export type EventName = (typeof EventName)[keyof typeof EventName] | (string & {});

export const eventNameSchema: EnumSchema<EventName> = s.enumOf<EventName>(EventName);
