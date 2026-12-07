import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compression options for the data that has been imported into the target table. The values are
 * NONE, GZIP, or ZSTD.
 */
export const InputCompressionTypeAmazonDynamoDbExportsImportsApi = {
  Gzip: "GZIP",
  Zstd: "ZSTD",
  None: "NONE",
} as const;
export type InputCompressionTypeAmazonDynamoDbExportsImportsApi =
  | (typeof InputCompressionTypeAmazonDynamoDbExportsImportsApi)[keyof typeof InputCompressionTypeAmazonDynamoDbExportsImportsApi]
  | (string & {});

export const inputCompressionTypeAmazonDynamoDbExportsImportsApiSchema: EnumSchema<InputCompressionTypeAmazonDynamoDbExportsImportsApi> =
  s.enumOf<InputCompressionTypeAmazonDynamoDbExportsImportsApi>(
    InputCompressionTypeAmazonDynamoDbExportsImportsApi,
  );
