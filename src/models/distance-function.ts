import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The distance function used to calculate similarity between vectors. */
export const DistanceFunction = {
  Cosine: "COSINE",
  DotProduct: "DOT_PRODUCT",
  Euclidean: "EUCLIDEAN",
} as const;
export type DistanceFunction = (typeof DistanceFunction)[keyof typeof DistanceFunction] | (string & {});

export const distanceFunctionSchema: EnumSchema<DistanceFunction> =
  s.enumOf<DistanceFunction>(DistanceFunction);
