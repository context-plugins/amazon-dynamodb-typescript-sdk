import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type PutRequest = {
  /**
   * A map of attribute name to attribute values, representing the primary key of an item to be
   * processed by PutItem. All of the table's primary key attributes must be specified, and their
   * data types must match those of the table's key schema. If any attributes are present in the
   * item that are part of an index key schema for the table, their types must match the index key
   * schema.
   */
  item: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRequestSchema: Schema<PutRequest> = s.object<PutRequest>(
  {
    item: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    _keysMap: {
      item: "Item",
    },
  },
  { additionalProperties: s.json() },
);
