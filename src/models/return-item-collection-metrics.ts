import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether item collection metrics are returned. If set to SIZE, the response includes
 * statistics about item collections, if any, that were modified during the operation are returned
 * in the response. If set to NONE (the default), no statistics are returned.
 */
export const ReturnItemCollectionMetrics = {
  Size: "SIZE",
  None: "NONE",
} as const;
export type ReturnItemCollectionMetrics =
  | (typeof ReturnItemCollectionMetrics)[keyof typeof ReturnItemCollectionMetrics]
  | (string & {});

export const returnItemCollectionMetricsSchema: EnumSchema<ReturnItemCollectionMetrics> =
  s.enumOf<ReturnItemCollectionMetrics>(ReturnItemCollectionMetrics);
