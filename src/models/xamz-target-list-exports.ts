import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExports = {
  DynamoDb20120810ListExports: "DynamoDB_20120810.ListExports",
} as const;
export type XAmzTargetListExports =
  | (typeof XAmzTargetListExports)[keyof typeof XAmzTargetListExports]
  | (string & {});

export const xAmzTargetListExportsSchema: EnumSchema<XAmzTargetListExports> =
  s.enumOf<XAmzTargetListExports>(XAmzTargetListExports);
