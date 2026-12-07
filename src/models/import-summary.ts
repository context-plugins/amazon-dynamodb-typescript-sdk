import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importStatusImportSummarySchema,
  type ImportStatusImportSummary,
} from "./import-status-import-summary.js";
import {
  inputFormatImportSummarySchema,
  type InputFormatImportSummary,
} from "./input-format-import-summary.js";
import { s3BucketSourceSchema, type S3BucketSource } from "./s3-bucket-source.js";

export type ImportSummary = {
  /** The Amazon Resource Number (ARN) corresponding to the import request. */
  importArn?: string;
  /** The status of the import operation. */
  importStatus?: ImportStatusImportSummary;
  /** The Amazon Resource Number (ARN) of the table being imported into. */
  tableArn?: string;
  s3BucketSource?: S3BucketSource;
  /**
   * The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with this import task.
   */
  cloudWatchLogGroupArn?: string;
  /** The format of the source data. Valid values are CSV, DYNAMODB_JSON or ION. */
  inputFormat?: InputFormatImportSummary;
  /** The time at which this import task began. */
  startTime?: Date;
  /** The time at which this import task ended. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSummarySchema: Schema<ImportSummary> = s.object<ImportSummary>(
  {
    importArn: s.optional(s.string()),
    importStatus: s.optional(s.lazy(() => importStatusImportSummarySchema)),
    tableArn: s.optional(s.string()),
    s3BucketSource: s.optional(s.lazy(() => s3BucketSourceSchema)),
    cloudWatchLogGroupArn: s.optional(s.string()),
    inputFormat: s.optional(s.lazy(() => inputFormatImportSummarySchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      importArn: "ImportArn",
      importStatus: "ImportStatus",
      tableArn: "TableArn",
      s3BucketSource: "S3BucketSource",
      cloudWatchLogGroupArn: "CloudWatchLogGroupArn",
      inputFormat: "InputFormat",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
