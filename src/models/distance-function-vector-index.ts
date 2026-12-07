import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The distance function used to calculate similarity between vectors. Valid values: COSINE,
 * EUCLIDEAN, DOT_PRODUCT.
 */
export const DistanceFunctionVectorIndex = {
  Cosine: "COSINE",
  DotProduct: "DOT_PRODUCT",
  Euclidean: "EUCLIDEAN",
} as const;
export type DistanceFunctionVectorIndex =
  | (typeof DistanceFunctionVectorIndex)[keyof typeof DistanceFunctionVectorIndex]
  | (string & {});

export const distanceFunctionVectorIndexSchema: EnumSchema<DistanceFunctionVectorIndex> =
  s.enumOf<DistanceFunctionVectorIndex>(DistanceFunctionVectorIndex);
