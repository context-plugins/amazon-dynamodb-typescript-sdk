import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Contains the type of filter to be applied on the DescribeStream API. Currently, the only value
 * this parameter accepts is CHILD_SHARDS.
 */
export const Type = {
  ChildShards: "CHILD_SHARDS",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
