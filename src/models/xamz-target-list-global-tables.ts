import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGlobalTables = {
  DynamoDb20120810ListGlobalTables: "DynamoDB_20120810.ListGlobalTables",
} as const;
export type XAmzTargetListGlobalTables =
  | (typeof XAmzTargetListGlobalTables)[keyof typeof XAmzTargetListGlobalTables]
  | (string & {});

export const xAmzTargetListGlobalTablesSchema: EnumSchema<XAmzTargetListGlobalTables> =
  s.enumOf<XAmzTargetListGlobalTables>(XAmzTargetListGlobalTables);
