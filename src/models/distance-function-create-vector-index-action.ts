import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The distance function used to calculate similarity. Valid values: COSINE, EUCLIDEAN, DOT_PRODUCT.
 */
export const DistanceFunctionCreateVectorIndexAction = {
  Cosine: "COSINE",
  DotProduct: "DOT_PRODUCT",
  Euclidean: "EUCLIDEAN",
} as const;
export type DistanceFunctionCreateVectorIndexAction =
  | (typeof DistanceFunctionCreateVectorIndexAction)[keyof typeof DistanceFunctionCreateVectorIndexAction]
  | (string & {});

export const distanceFunctionCreateVectorIndexActionSchema: EnumSchema<DistanceFunctionCreateVectorIndexAction> =
  s.enumOf<DistanceFunctionCreateVectorIndexAction>(DistanceFunctionCreateVectorIndexAction);
