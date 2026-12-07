import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportFormatExportTableToPointInTimeInputSchema,
  type ExportFormatExportTableToPointInTimeInput,
} from "./export-format-export-table-to-point-in-time-input.js";
import {
  exportTypeExportTableToPointInTimeInputSchema,
  type ExportTypeExportTableToPointInTimeInput,
} from "./export-type-export-table-to-point-in-time-input.js";
import { filterSpecificationSchema, type FilterSpecification } from "./filter-specification.js";
import {
  incrementalExportSpecificationSchema,
  type IncrementalExportSpecification,
} from "./incremental-export-specification.js";
import {
  s3SseAlgorithmExportTableToPointInTimeInputSchema,
  type S3SseAlgorithmExportTableToPointInTimeInput,
} from "./s3-sse-algorithm-export-table-to-point-in-time-input.js";

export type ExportTableToPointInTimeInput = {
  /** The Amazon Resource Name (ARN) associated with the table to export. */
  tableArn: string;
  /**
   * Time in the past from which to export table data, counted in seconds from the start of the Unix
   * epoch. The table export will be a snapshot of the table's state at this point in time.
   */
  exportTime?: Date;
  /**
   * Providing a ClientToken makes the call to ExportTableToPointInTimeInput idempotent, meaning
   * that multiple identical calls have the same effect as one single call. A client token is valid
   * for 8 hours after the first request that uses it is completed. After 8 hours, any request with
   * the same client token is treated as a new request. Do not resubmit the same request with the
   * same client token for more than 8 hours, or the result might not be idempotent. If you submit a
   * request with the same client token but a change in other parameters within the 8-hour
   * idempotency window, DynamoDB returns an Exp
   */
  clientToken?: string;
  /** The name of the Amazon S3 bucket to export the snapshot to. */
  s3Bucket: string;
  /**
   * The ID of the Amazon Web Services account that owns the bucket the export will be stored in.
   * S3BucketOwner is a required parameter when exporting to a S3 bucket in another account.
   */
  s3BucketOwner?: string;
  /** The Amazon S3 bucket prefix to use as the file name and path of the exported snapshot. */
  s3Prefix?: string;
  /**
   * Type of encryption used on the bucket where export data will be stored. Valid values for
   * S3SseAlgorithm are: AES256 - server-side encryption with Amazon S3 managed keys KMS -
   * server-side encryption with KMS managed keys
   */
  s3SseAlgorithm?: S3SseAlgorithmExportTableToPointInTimeInput;
  /**
   * The ID of the KMS managed key used to encrypt the S3 bucket where export data will be stored
   * (if applicable).
   */
  s3SseKmsKeyId?: string;
  /** The format for the exported data. Valid values for ExportFormat are DYNAMODB_JSON or ION. */
  exportFormat?: ExportFormatExportTableToPointInTimeInput;
  /**
   * Choice of whether to execute as a full export or incremental export. Valid values are
   * FULL_EXPORT or INCREMENTAL_EXPORT. The default value is FULL_EXPORT. If INCREMENTAL_EXPORT is
   * provided, the IncrementalExportSpecification must also be used.
   */
  exportType?: ExportTypeExportTableToPointInTimeInput;
  incrementalExportSpecification?: IncrementalExportSpecification;
  filterSpecification?: FilterSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTableToPointInTimeInputSchema: Schema<ExportTableToPointInTimeInput> =
  s.object<ExportTableToPointInTimeInput>(
    {
      tableArn: s.string(),
      exportTime: s.optional(s.dateTime()),
      clientToken: s.optional(s.string()),
      s3Bucket: s.string(),
      s3BucketOwner: s.optional(s.string()),
      s3Prefix: s.optional(s.string()),
      s3SseAlgorithm: s.optional(s.lazy(() => s3SseAlgorithmExportTableToPointInTimeInputSchema)),
      s3SseKmsKeyId: s.optional(s.string()),
      exportFormat: s.optional(s.lazy(() => exportFormatExportTableToPointInTimeInputSchema)),
      exportType: s.optional(s.lazy(() => exportTypeExportTableToPointInTimeInputSchema)),
      incrementalExportSpecification: s.optional(s.lazy(() => incrementalExportSpecificationSchema)),
      filterSpecification: s.optional(s.lazy(() => filterSpecificationSchema)),
      _keysMap: {
        tableArn: "TableArn",
        exportTime: "ExportTime",
        clientToken: "ClientToken",
        s3Bucket: "S3Bucket",
        s3BucketOwner: "S3BucketOwner",
        s3Prefix: "S3Prefix",
        s3SseAlgorithm: "S3SseAlgorithm",
        s3SseKmsKeyId: "S3SseKmsKeyId",
        exportFormat: "ExportFormat",
        exportType: "ExportType",
        incrementalExportSpecification: "IncrementalExportSpecification",
        filterSpecification: "FilterSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
