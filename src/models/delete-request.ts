import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type DeleteRequest = {
  /**
   * A map of attribute name to attribute values, representing the primary key of the item to
   * delete. All of the table's primary key attributes must be specified, and their data types must
   * match those of the table's key schema.
   */
  key: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRequestSchema: Schema<DeleteRequest> = s.object<DeleteRequest>(
  {
    key: s.record(
      s.string(),
      s.lazy(() => attributeValueSchema),
    ),
    _keysMap: {
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
