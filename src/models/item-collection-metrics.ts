import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type ItemCollectionMetrics = {
  /**
   * The partition key value of the item collection. This value is the same as the partition key
   * value of the item.
   */
  itemCollectionKey?: Record<string, AttributeValue>;
  /**
   * An estimate of item collection size, in gigabytes. This value is a two-element array containing
   * a lower bound and an upper bound for the estimate. The estimate includes the size of all the
   * items in the table, plus the size of all attributes projected into all of the local secondary
   * indexes on that table. Use this estimate to measure whether a local secondary index is
   * approaching its size limit. The estimate is subject to change over time; therefore, do not rely
   * on the precision or accuracy of the estimate.
   */
  sizeEstimateRangeGb?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemCollectionMetricsSchema: Schema<ItemCollectionMetrics> = s.object<ItemCollectionMetrics>(
  {
    itemCollectionKey: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    sizeEstimateRangeGb: s.optional(s.array(s.float64())),
    _keysMap: {
      itemCollectionKey: "ItemCollectionKey",
      sizeEstimateRangeGb: "SizeEstimateRangeGB",
    },
  },
  { additionalProperties: s.json() },
);
