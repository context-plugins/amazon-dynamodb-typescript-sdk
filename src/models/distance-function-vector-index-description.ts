import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The distance function used to calculate similarity between vectors. */
export const DistanceFunctionVectorIndexDescription = {
  Cosine: "COSINE",
  DotProduct: "DOT_PRODUCT",
  Euclidean: "EUCLIDEAN",
} as const;
export type DistanceFunctionVectorIndexDescription =
  | (typeof DistanceFunctionVectorIndexDescription)[keyof typeof DistanceFunctionVectorIndexDescription]
  | (string & {});

export const distanceFunctionVectorIndexDescriptionSchema: EnumSchema<DistanceFunctionVectorIndexDescription> =
  s.enumOf<DistanceFunctionVectorIndexDescription>(DistanceFunctionVectorIndexDescription);
