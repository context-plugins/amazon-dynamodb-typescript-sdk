import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportFormatSchema, type ExportFormat } from "./export-format.js";
import { exportStatusSchema, type ExportStatus } from "./export-status.js";
import { exportTypeSchema, type ExportType } from "./export-type.js";
import { filterSpecificationSchema, type FilterSpecification } from "./filter-specification.js";
import {
  incrementalExportSpecificationSchema,
  type IncrementalExportSpecification,
} from "./incremental-export-specification.js";
import {
  s3SseAlgorithmAmazonDynamoDbExportsImportsApiSchema,
  type S3SseAlgorithmAmazonDynamoDbExportsImportsApi,
} from "./s3-sse-algorithm-amazon-dynamo-db-exports-imports-api.js";

export type ExportDescription = {
  /** The Amazon Resource Name (ARN) of the table export. */
  exportArn?: string;
  /** Export can be in one of the following states: IN_PROGRESS, COMPLETED, or FAILED. */
  exportStatus?: ExportStatus;
  /** The time at which the export task began. */
  startTime?: Date;
  /** The time at which the export task completed. */
  endTime?: Date;
  /** The name of the manifest file for the export task. */
  exportManifest?: string;
  /** The Amazon Resource Name (ARN) of the table that was exported. */
  tableArn?: string;
  /** Unique ID of the table that was exported. */
  tableId?: string;
  /** Point in time from which table data was exported. */
  exportTime?: Date;
  /**
   * The client token that was provided for the export task. A client token makes calls to
   * ExportTableToPointInTimeInput idempotent, meaning that multiple identical calls have the same
   * effect as one single call.
   */
  clientToken?: string;
  /** The name of the Amazon S3 bucket containing the export. */
  s3Bucket?: string;
  /** The ID of the Amazon Web Services account that owns the bucket containing the export. */
  s3BucketOwner?: string;
  /** The Amazon S3 bucket prefix used as the file name and path of the exported snapshot. */
  s3Prefix?: string;
  /**
   * Type of encryption used on the bucket where export data is stored. Valid values for
   * S3SseAlgorithm are: AES256 - server-side encryption with Amazon S3 managed keys KMS -
   * server-side encryption with KMS managed keys
   */
  s3SseAlgorithm?: S3SseAlgorithmAmazonDynamoDbExportsImportsApi;
  /**
   * The ID of the KMS managed key used to encrypt the S3 bucket where export data is stored (if
   * applicable).
   */
  s3SseKmsKeyId?: string;
  /** Status code for the result of the failed export. */
  failureCode?: string;
  /** Export failure reason description. */
  failureMessage?: string;
  /** The format of the exported data. Valid values for ExportFormat are DYNAMODB_JSON or ION. */
  exportFormat?: ExportFormat;
  /** The billable size of the table export. */
  billedSizeBytes?: number;
  /** The number of items exported. */
  itemCount?: number;
  /** The type of export that was performed. Valid values are FULL_EXPORT or INCREMENTAL_EXPORT. */
  exportType?: ExportType;
  incrementalExportSpecification?: IncrementalExportSpecification;
  filterSpecification?: FilterSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportDescriptionSchema: Schema<ExportDescription> = s.object<ExportDescription>(
  {
    exportArn: s.optional(s.string()),
    exportStatus: s.optional(s.lazy(() => exportStatusSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    exportManifest: s.optional(s.string()),
    tableArn: s.optional(s.string()),
    tableId: s.optional(s.string()),
    exportTime: s.optional(s.dateTime()),
    clientToken: s.optional(s.string()),
    s3Bucket: s.optional(s.string()),
    s3BucketOwner: s.optional(s.string()),
    s3Prefix: s.optional(s.string()),
    s3SseAlgorithm: s.optional(s.lazy(() => s3SseAlgorithmAmazonDynamoDbExportsImportsApiSchema)),
    s3SseKmsKeyId: s.optional(s.string()),
    failureCode: s.optional(s.string()),
    failureMessage: s.optional(s.string()),
    exportFormat: s.optional(s.lazy(() => exportFormatSchema)),
    billedSizeBytes: s.optional(s.int()),
    itemCount: s.optional(s.int()),
    exportType: s.optional(s.lazy(() => exportTypeSchema)),
    incrementalExportSpecification: s.optional(s.lazy(() => incrementalExportSpecificationSchema)),
    filterSpecification: s.optional(s.lazy(() => filterSpecificationSchema)),
    _keysMap: {
      exportArn: "ExportArn",
      exportStatus: "ExportStatus",
      startTime: "StartTime",
      endTime: "EndTime",
      exportManifest: "ExportManifest",
      tableArn: "TableArn",
      tableId: "TableId",
      exportTime: "ExportTime",
      clientToken: "ClientToken",
      s3Bucket: "S3Bucket",
      s3BucketOwner: "S3BucketOwner",
      s3Prefix: "S3Prefix",
      s3SseAlgorithm: "S3SseAlgorithm",
      s3SseKmsKeyId: "S3SseKmsKeyId",
      failureCode: "FailureCode",
      failureMessage: "FailureMessage",
      exportFormat: "ExportFormat",
      billedSizeBytes: "BilledSizeBytes",
      itemCount: "ItemCount",
      exportType: "ExportType",
      incrementalExportSpecification: "IncrementalExportSpecification",
      filterSpecification: "FilterSpecification",
    },
  },
  { additionalProperties: s.json() },
);
