import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBackups = {
  DynamoDb20120810ListBackups: "DynamoDB_20120810.ListBackups",
} as const;
export type XAmzTargetListBackups =
  | (typeof XAmzTargetListBackups)[keyof typeof XAmzTargetListBackups]
  | (string & {});

export const xAmzTargetListBackupsSchema: EnumSchema<XAmzTargetListBackups> =
  s.enumOf<XAmzTargetListBackups>(XAmzTargetListBackups);
