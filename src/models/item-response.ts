import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type ItemResponse = {
  /** Map of attribute data consisting of the data type and attribute value. */
  item?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemResponseSchema: Schema<ItemResponse> = s.object<ItemResponse>(
  {
    item: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      item: "Item",
    },
  },
  { additionalProperties: s.json() },
);
