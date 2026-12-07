import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";
import { itemCollectionMetricsSchema, type ItemCollectionMetrics } from "./item-collection-metrics.js";

export type DeleteItemOutput = {
  /**
   * A map of attribute names to AttributeValue objects, representing the item as it appeared before
   * the DeleteItem operation. This map appears in the response only if ReturnValues was specified
   * as ALL_OLD in the request.
   */
  attributes?: Record<string, AttributeValue>;
  consumedCapacity?: ConsumedCapacity;
  itemCollectionMetrics?: ItemCollectionMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteItemOutputSchema: Schema<DeleteItemOutput> = s.object<DeleteItemOutput>(
  {
    attributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    consumedCapacity: s.optional(s.lazy(() => consumedCapacitySchema)),
    itemCollectionMetrics: s.optional(s.lazy(() => itemCollectionMetricsSchema)),
    _keysMap: {
      attributes: "Attributes",
      consumedCapacity: "ConsumedCapacity",
      itemCollectionMetrics: "ItemCollectionMetrics",
    },
  },
  { additionalProperties: s.json() },
);
