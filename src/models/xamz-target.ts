import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTarget = {
  DynamoDb20120810CreateBackup: "DynamoDB_20120810.CreateBackup",
} as const;
export type XAmzTarget = (typeof XAmzTarget)[keyof typeof XAmzTarget] | (string & {});

export const xAmzTargetSchema: EnumSchema<XAmzTarget> = s.enumOf<XAmzTarget>(XAmzTarget);
