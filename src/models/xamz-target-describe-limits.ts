import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLimits = {
  DynamoDb20120810DescribeLimits: "DynamoDB_20120810.DescribeLimits",
} as const;
export type XAmzTargetDescribeLimits =
  | (typeof XAmzTargetDescribeLimits)[keyof typeof XAmzTargetDescribeLimits]
  | (string & {});

export const xAmzTargetDescribeLimitsSchema: EnumSchema<XAmzTargetDescribeLimits> =
  s.enumOf<XAmzTargetDescribeLimits>(XAmzTargetDescribeLimits);
