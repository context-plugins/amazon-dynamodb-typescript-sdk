import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the source data going into the target table. */
export const InputFormatAmazonDynamoDbExportsImportsApi = {
  DynamodbJson: "DYNAMODB_JSON",
  Ion: "ION",
  Csv: "CSV",
} as const;
export type InputFormatAmazonDynamoDbExportsImportsApi =
  | (typeof InputFormatAmazonDynamoDbExportsImportsApi)[keyof typeof InputFormatAmazonDynamoDbExportsImportsApi]
  | (string & {});

export const inputFormatAmazonDynamoDbExportsImportsApiSchema: EnumSchema<InputFormatAmazonDynamoDbExportsImportsApi> =
  s.enumOf<InputFormatAmazonDynamoDbExportsImportsApi>(InputFormatAmazonDynamoDbExportsImportsApi);
