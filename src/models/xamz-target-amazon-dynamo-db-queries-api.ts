import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbQueriesApi = {
  DynamoDb20120810ExecuteStatement: "DynamoDB_20120810.ExecuteStatement",
} as const;
export type XAmzTargetAmazonDynamoDbQueriesApi =
  | (typeof XAmzTargetAmazonDynamoDbQueriesApi)[keyof typeof XAmzTargetAmazonDynamoDbQueriesApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbQueriesApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbQueriesApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbQueriesApi>(XAmzTargetAmazonDynamoDbQueriesApi);
