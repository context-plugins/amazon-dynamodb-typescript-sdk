import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";
import { itemCollectionMetricsSchema, type ItemCollectionMetrics } from "./item-collection-metrics.js";

export type PutItemOutput = {
  /**
   * The attribute values as they appeared before the PutItem operation, but only if ReturnValues is
   * specified as ALL_OLD in the request. Each element consists of an attribute name and an
   * attribute value.
   */
  attributes?: Record<string, AttributeValue>;
  consumedCapacity?: ConsumedCapacity;
  itemCollectionMetrics?: ItemCollectionMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putItemOutputSchema: Schema<PutItemOutput> = s.object<PutItemOutput>(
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
