import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of encryption used on the bucket where export data is stored. Valid values for
 * S3SseAlgorithm are: AES256 - server-side encryption with Amazon S3 managed keys KMS - server-side
 * encryption with KMS managed keys
 */
export const S3SseAlgorithmAmazonDynamoDbExportsImportsApi = {
  Aes256: "AES256",
  Kms: "KMS",
} as const;
export type S3SseAlgorithmAmazonDynamoDbExportsImportsApi =
  | (typeof S3SseAlgorithmAmazonDynamoDbExportsImportsApi)[keyof typeof S3SseAlgorithmAmazonDynamoDbExportsImportsApi]
  | (string & {});

export const s3SseAlgorithmAmazonDynamoDbExportsImportsApiSchema: EnumSchema<S3SseAlgorithmAmazonDynamoDbExportsImportsApi> =
  s.enumOf<S3SseAlgorithmAmazonDynamoDbExportsImportsApi>(S3SseAlgorithmAmazonDynamoDbExportsImportsApi);
