import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputCompressionTypeSchema, type InputCompressionType } from "./input-compression-type.js";
import { inputFormatSchema, type InputFormat } from "./input-format.js";

export type InputS3Configuration = {
  /**
   * The Amazon Web Services account ID of the input bucket owner. If you omit this value, DynamoDB
   * uses the Amazon Web Services account ID of the requester. S3BucketOwner is required when the
   * bucket is owned by another Amazon Web Services account.
   */
  s3BucketOwner?: string;
  /** The name of the Amazon S3 bucket that contains the input objects. */
  s3Bucket: string;
  /** An optional key prefix that limits the input to matching objects in the Amazon S3 bucket. */
  s3KeyPrefix?: string;
  /**
   * The format of the input objects. DYNAMODB_JSON uses JSON Lines, with one JSON record per line.
   * ION uses a sequence of Ion structs.
   */
  inputFormat: InputFormat;
  /**
   * The compression type of the input objects. Valid values are GZIP, ZSTD, and NONE. If you don't
   * specify a value, DynamoDB uses NONE.
   */
  inputCompressionType?: InputCompressionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputS3ConfigurationSchema: Schema<InputS3Configuration> = s.object<InputS3Configuration>(
  {
    s3BucketOwner: s.optional(s.string()),
    s3Bucket: s.string(),
    s3KeyPrefix: s.optional(s.string()),
    inputFormat: inputFormatSchema,
    inputCompressionType: s.optional(s.lazy(() => inputCompressionTypeSchema)),
    _keysMap: {
      s3BucketOwner: "S3BucketOwner",
      s3Bucket: "S3Bucket",
      s3KeyPrefix: "S3KeyPrefix",
      inputFormat: "InputFormat",
      inputCompressionType: "InputCompressionType",
    },
  },
  { additionalProperties: s.json() },
);
