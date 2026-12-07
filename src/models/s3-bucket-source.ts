import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3BucketSource = {
  /**
   * The account number of the S3 bucket that is being imported from. If the bucket is owned by the
   * requester this is optional.
   */
  s3BucketOwner?: string;
  /** The S3 bucket that is being imported from. */
  s3Bucket: string;
  /** The key prefix shared by all S3 Objects that are being imported. */
  s3KeyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketSourceSchema: Schema<S3BucketSource> = s.object<S3BucketSource>(
  {
    s3BucketOwner: s.optional(s.string()),
    s3Bucket: s.string(),
    s3KeyPrefix: s.optional(s.string()),
    _keysMap: {
      s3BucketOwner: "S3BucketOwner",
      s3Bucket: "S3Bucket",
      s3KeyPrefix: "S3KeyPrefix",
    },
  },
  { additionalProperties: s.json() },
);
