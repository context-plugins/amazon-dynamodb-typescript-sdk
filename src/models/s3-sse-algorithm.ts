import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The server-side encryption algorithm for the output objects. Valid values are AES256 and KMS. If
 * you don't specify a value, Amazon S3 applies the destination bucket's default encryption
 * settings.
 */
export const S3SseAlgorithm = {
  Aes256: "AES256",
  Kms: "KMS",
} as const;
export type S3SseAlgorithm = (typeof S3SseAlgorithm)[keyof typeof S3SseAlgorithm] | (string & {});

export const s3SseAlgorithmSchema: EnumSchema<S3SseAlgorithm> = s.enumOf<S3SseAlgorithm>(S3SseAlgorithm);
