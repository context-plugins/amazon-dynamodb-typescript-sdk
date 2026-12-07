import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import { s3SseAlgorithmSchema, type S3SseAlgorithm } from "./s3-sse-algorithm.js";

export type OutputS3Configuration = {
  /**
   * The Amazon Web Services account ID of the output bucket owner. If you omit this value, DynamoDB
   * uses the Amazon Web Services account ID of the requester. S3BucketOwner is required when the
   * bucket is owned by another Amazon Web Services account.
   */
  s3BucketOwner?: string;
  /** The name of the Amazon S3 bucket where DynamoDB writes output records. */
  s3Bucket?: string;
  /** An optional key prefix under which DynamoDB writes the output records. */
  s3KeyPrefix?: string;
  /**
   * The server-side encryption algorithm for the output objects. Valid values are AES256 and KMS.
   * If you don't specify a value, Amazon S3 applies the destination bucket's default encryption
   * settings.
   */
  s3SseAlgorithm?: S3SseAlgorithm;
  /**
   * The identifier of the KMS key that encrypts the output objects. Specify this value when
   * S3SseAlgorithm is KMS. Don't specify it when the algorithm is AES256.
   */
  s3SseKmsKeyId?: string;
  /**
   * The following values describe the types of output that DynamoDB writes for individual input
   * items. Include one or both values. ERROR Reports input records or input objects that DynamoDB
   * couldn't process. This includes malformed input and item validation failures, such as a missing
   * or incorrectly typed primary key attribute or an item that exceeds a DynamoDB limit.
   * CONDITION_CHECK_FAILURE Reports the attempted item and, when present, the existing item for a
   * write whose condition expression evaluates to false.
   */
  outputType: OutputType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputS3ConfigurationSchema: Schema<OutputS3Configuration> = s.object<OutputS3Configuration>(
  {
    s3BucketOwner: s.optional(s.string()),
    s3Bucket: s.optional(s.string()),
    s3KeyPrefix: s.optional(s.string()),
    s3SseAlgorithm: s.optional(s.lazy(() => s3SseAlgorithmSchema)),
    s3SseKmsKeyId: s.optional(s.string()),
    outputType: s.array(s.lazy(() => outputTypeSchema)),
    _keysMap: {
      s3BucketOwner: "S3BucketOwner",
      s3Bucket: "S3Bucket",
      s3KeyPrefix: "S3KeyPrefix",
      s3SseAlgorithm: "S3SseAlgorithm",
      s3SseKmsKeyId: "S3SseKmsKeyId",
      outputType: "OutputType",
    },
  },
  { additionalProperties: s.json() },
);
