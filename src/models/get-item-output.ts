import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type GetItemOutput = {
  /** A map of attribute names to AttributeValue objects, as specified by ProjectionExpression. */
  item?: Record<string, AttributeValue>;
  consumedCapacity?: ConsumedCapacity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getItemOutputSchema: Schema<GetItemOutput> = s.object<GetItemOutput>(
  {
    item: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    consumedCapacity: s.optional(s.lazy(() => consumedCapacitySchema)),
    _keysMap: {
      item: "Item",
      consumedCapacity: "ConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
