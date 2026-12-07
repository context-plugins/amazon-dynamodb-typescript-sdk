import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";
import { itemCollectionMetricsSchema, type ItemCollectionMetrics } from "./item-collection-metrics.js";

export type UpdateItemOutput = {
  /**
   * A map of attribute values as they appear before or after the UpdateItem operation, as
   * determined by the ReturnValues parameter. The Attributes map is only present if the update was
   * successful and ReturnValues was specified as something other than NONE in the request. Each
   * element represents one attribute.
   */
  attributes?: Record<string, AttributeValue>;
  consumedCapacity?: ConsumedCapacity;
  itemCollectionMetrics?: ItemCollectionMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateItemOutputSchema: Schema<UpdateItemOutput> = s.object<UpdateItemOutput>(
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
