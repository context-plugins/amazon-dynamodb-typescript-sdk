import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSearchVectors = {
  DynamoDb20120810SearchVectors: "DynamoDB_20120810.SearchVectors",
} as const;
export type XAmzTargetSearchVectors =
  | (typeof XAmzTargetSearchVectors)[keyof typeof XAmzTargetSearchVectors]
  | (string & {});

export const xAmzTargetSearchVectorsSchema: EnumSchema<XAmzTargetSearchVectors> =
  s.enumOf<XAmzTargetSearchVectors>(XAmzTargetSearchVectors);
