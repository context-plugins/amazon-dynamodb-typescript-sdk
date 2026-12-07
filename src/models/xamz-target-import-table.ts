import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportTable = {
  DynamoDb20120810ImportTable: "DynamoDB_20120810.ImportTable",
} as const;
export type XAmzTargetImportTable =
  | (typeof XAmzTargetImportTable)[keyof typeof XAmzTargetImportTable]
  | (string & {});

export const xAmzTargetImportTableSchema: EnumSchema<XAmzTargetImportTable> =
  s.enumOf<XAmzTargetImportTable>(XAmzTargetImportTable);
