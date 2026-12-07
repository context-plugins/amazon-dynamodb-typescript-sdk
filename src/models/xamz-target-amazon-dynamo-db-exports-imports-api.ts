import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbExportsImportsApi = {
  DynamoDb20120810ExportTableToPointInTime: "DynamoDB_20120810.ExportTableToPointInTime",
} as const;
export type XAmzTargetAmazonDynamoDbExportsImportsApi =
  | (typeof XAmzTargetAmazonDynamoDbExportsImportsApi)[keyof typeof XAmzTargetAmazonDynamoDbExportsImportsApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbExportsImportsApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbExportsImportsApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbExportsImportsApi>(XAmzTargetAmazonDynamoDbExportsImportsApi);
