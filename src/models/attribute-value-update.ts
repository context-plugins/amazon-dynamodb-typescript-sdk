import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type AttributeValueUpdate = {
  /** Exactly one member is set. */
  value?: AttributeValue;
  /**
   * Specifies how to perform the update. Valid values are PUT (default), DELETE, and ADD. The
   * behavior depends on whether the specified primary key already exists in the table. If an item
   * with the specified Key is found in the table: PUT - Adds the specified attribute to the item.
   * If the attribute already exists, it is replaced by the new value. DELETE - If no value is
   * specified, the attribute and its value are removed from the item. The data type of the
   * specified value must match the existing value's data type. If a set of values is specified,
   * then those values are subtracted from the old set. Fo
   */
  action?: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueUpdateSchema: Schema<AttributeValueUpdate> = s.object<AttributeValueUpdate>(
  {
    value: s.optional(s.lazy(() => attributeValueSchema)),
    action: s.optional(s.lazy(() => actionSchema)),
    _keysMap: {
      value: "Value",
      action: "Action",
    },
  },
  { additionalProperties: s.json() },
);
