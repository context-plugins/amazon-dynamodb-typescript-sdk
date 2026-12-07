import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of encryption used on the bucket where export data will be stored. Valid values for
 * S3SseAlgorithm are: AES256 - server-side encryption with Amazon S3 managed keys KMS - server-side
 * encryption with KMS managed keys
 */
export const S3SseAlgorithmExportTableToPointInTimeInput = {
  Aes256: "AES256",
  Kms: "KMS",
} as const;
export type S3SseAlgorithmExportTableToPointInTimeInput =
  | (typeof S3SseAlgorithmExportTableToPointInTimeInput)[keyof typeof S3SseAlgorithmExportTableToPointInTimeInput]
  | (string & {});

export const s3SseAlgorithmExportTableToPointInTimeInputSchema: EnumSchema<S3SseAlgorithmExportTableToPointInTimeInput> =
  s.enumOf<S3SseAlgorithmExportTableToPointInTimeInput>(S3SseAlgorithmExportTableToPointInTimeInput);
