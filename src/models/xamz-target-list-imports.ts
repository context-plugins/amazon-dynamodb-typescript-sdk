import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListImports = {
  DynamoDb20120810ListImports: "DynamoDB_20120810.ListImports",
} as const;
export type XAmzTargetListImports =
  | (typeof XAmzTargetListImports)[keyof typeof XAmzTargetListImports]
  | (string & {});

export const xAmzTargetListImportsSchema: EnumSchema<XAmzTargetListImports> =
  s.enumOf<XAmzTargetListImports>(XAmzTargetListImports);
