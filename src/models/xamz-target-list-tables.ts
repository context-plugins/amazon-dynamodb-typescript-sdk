import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTables = {
  DynamoDb20120810ListTables: "DynamoDB_20120810.ListTables",
} as const;
export type XAmzTargetListTables =
  | (typeof XAmzTargetListTables)[keyof typeof XAmzTargetListTables]
  | (string & {});

export const xAmzTargetListTablesSchema: EnumSchema<XAmzTargetListTables> =
  s.enumOf<XAmzTargetListTables>(XAmzTargetListTables);
