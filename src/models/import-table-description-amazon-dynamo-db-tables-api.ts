import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";
import {
  inputCompressionTypeAmazonDynamoDbExportsImportsApiSchema,
  type InputCompressionTypeAmazonDynamoDbExportsImportsApi,
} from "./input-compression-type-amazon-dynamo-db-exports-imports-api.js";
import {
  inputFormatAmazonDynamoDbExportsImportsApiSchema,
  type InputFormatAmazonDynamoDbExportsImportsApi,
} from "./input-format-amazon-dynamo-db-exports-imports-api.js";
import { inputFormatOptionsSchema, type InputFormatOptions } from "./input-format-options.js";
import { s3BucketSourceSchema, type S3BucketSource } from "./s3-bucket-source.js";
import {
  tableCreationParametersAmazonDynamoDbTablesApiSchema,
  type TableCreationParametersAmazonDynamoDbTablesApi,
} from "./table-creation-parameters-amazon-dynamo-db-tables-api.js";

export type ImportTableDescriptionAmazonDynamoDbTablesApi = {
  /** The Amazon Resource Number (ARN) corresponding to the import request. */
  importArn?: string;
  /** The status of the import. */
  importStatus?: ImportStatus;
  /** The Amazon Resource Number (ARN) of the table being imported into. */
  tableArn?: string;
  /** The table id corresponding to the table created by import table process. */
  tableId?: string;
  /**
   * The client token that was provided for the import task. Reusing the client token on retry makes
   * a call to ImportTable idempotent.
   */
  clientToken?: string;
  s3BucketSource?: S3BucketSource;
  /** The number of errors occurred on importing the source file into the target table. */
  errorCount?: number;
  /**
   * The Amazon Resource Number (ARN) of the Cloudwatch Log Group associated with the target table.
   */
  cloudWatchLogGroupArn?: string;
  /** The format of the source data going into the target table. */
  inputFormat?: InputFormatAmazonDynamoDbExportsImportsApi;
  inputFormatOptions?: InputFormatOptions;
  /**
   * The compression options for the data that has been imported into the target table. The values
   * are NONE, GZIP, or ZSTD.
   */
  inputCompressionType?: InputCompressionTypeAmazonDynamoDbExportsImportsApi;
  tableCreationParameters?: TableCreationParametersAmazonDynamoDbTablesApi;
  /** The time when this import task started. */
  startTime?: Date;
  /** The time at which the creation of the table associated with this import task completed. */
  endTime?: Date;
  /** The total size of data processed from the source file, in Bytes. */
  processedSizeBytes?: number;
  /** The total number of items processed from the source file. */
  processedItemCount?: number;
  /** The number of items successfully imported into the new table. */
  importedItemCount?: number;
  /** The error code corresponding to the failure that the import job ran into during execution. */
  failureCode?: string;
  /**
   * The error message corresponding to the failure that the import job ran into during execution.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTableDescriptionAmazonDynamoDbTablesApiSchema: Schema<ImportTableDescriptionAmazonDynamoDbTablesApi> =
  s.object<ImportTableDescriptionAmazonDynamoDbTablesApi>(
    {
      importArn: s.optional(s.string()),
      importStatus: s.optional(s.lazy(() => importStatusSchema)),
      tableArn: s.optional(s.string()),
      tableId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      s3BucketSource: s.optional(s.lazy(() => s3BucketSourceSchema)),
      errorCount: s.optional(s.int()),
      cloudWatchLogGroupArn: s.optional(s.string()),
      inputFormat: s.optional(s.lazy(() => inputFormatAmazonDynamoDbExportsImportsApiSchema)),
      inputFormatOptions: s.optional(s.lazy(() => inputFormatOptionsSchema)),
      inputCompressionType: s.optional(
        s.lazy(() => inputCompressionTypeAmazonDynamoDbExportsImportsApiSchema),
      ),
      tableCreationParameters: s.optional(s.lazy(() => tableCreationParametersAmazonDynamoDbTablesApiSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      processedSizeBytes: s.optional(s.int()),
      processedItemCount: s.optional(s.int()),
      importedItemCount: s.optional(s.int()),
      failureCode: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      _keysMap: {
        importArn: "ImportArn",
        importStatus: "ImportStatus",
        tableArn: "TableArn",
        tableId: "TableId",
        clientToken: "ClientToken",
        s3BucketSource: "S3BucketSource",
        errorCount: "ErrorCount",
        cloudWatchLogGroupArn: "CloudWatchLogGroupArn",
        inputFormat: "InputFormat",
        inputFormatOptions: "InputFormatOptions",
        inputCompressionType: "InputCompressionType",
        tableCreationParameters: "TableCreationParameters",
        startTime: "StartTime",
        endTime: "EndTime",
        processedSizeBytes: "ProcessedSizeBytes",
        processedItemCount: "ProcessedItemCount",
        importedItemCount: "ImportedItemCount",
        failureCode: "FailureCode",
        failureMessage: "FailureMessage",
      },
    },
    { additionalProperties: s.json() },
  );
