import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetQuery = {
  DynamoDb20120810Query: "DynamoDB_20120810.Query",
} as const;
export type XAmzTargetQuery = (typeof XAmzTargetQuery)[keyof typeof XAmzTargetQuery] | (string & {});

export const xAmzTargetQuerySchema: EnumSchema<XAmzTargetQuery> = s.enumOf<XAmzTargetQuery>(XAmzTargetQuery);
