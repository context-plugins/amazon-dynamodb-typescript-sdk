import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputCompressionTypeImportTableInputSchema,
  type InputCompressionTypeImportTableInput,
} from "./input-compression-type-import-table-input.js";
import {
  inputFormatImportTableInputSchema,
  type InputFormatImportTableInput,
} from "./input-format-import-table-input.js";
import { inputFormatOptionsSchema, type InputFormatOptions } from "./input-format-options.js";
import { s3BucketSourceSchema, type S3BucketSource } from "./s3-bucket-source.js";
import { tableCreationParametersSchema, type TableCreationParameters } from "./table-creation-parameters.js";

export type ImportTableInput = {
  /**
   * Providing a ClientToken makes the call to ImportTableInput idempotent, meaning that multiple
   * identical calls have the same effect as one single call. A client token is valid for 8 hours
   * after the first request that uses it is completed. After 8 hours, any request with the same
   * client token is treated as a new request. Do not resubmit the same request with the same client
   * token for more than 8 hours, or the result might not be idempotent. If you submit a request
   * with the same client token but a change in other parameters within the 8-hour idempotency
   * window, DynamoDB returns an IdempotentParame
   */
  clientToken?: string;
  s3BucketSource: S3BucketSource;
  /** The format of the source data. Valid values for ImportFormat are CSV, DYNAMODB_JSON or ION. */
  inputFormat: InputFormatImportTableInput;
  inputFormatOptions?: InputFormatOptions;
  /** Type of compression to be used on the input coming from the imported table. */
  inputCompressionType?: InputCompressionTypeImportTableInput;
  tableCreationParameters: TableCreationParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importTableInputSchema: Schema<ImportTableInput> = s.object<ImportTableInput>(
  {
    clientToken: s.optional(s.string()),
    s3BucketSource: s3BucketSourceSchema,
    inputFormat: inputFormatImportTableInputSchema,
    inputFormatOptions: s.optional(s.lazy(() => inputFormatOptionsSchema)),
    inputCompressionType: s.optional(s.lazy(() => inputCompressionTypeImportTableInputSchema)),
    tableCreationParameters: tableCreationParametersSchema,
    _keysMap: {
      clientToken: "ClientToken",
      s3BucketSource: "S3BucketSource",
      inputFormat: "InputFormat",
      inputFormatOptions: "InputFormatOptions",
      inputCompressionType: "InputCompressionType",
      tableCreationParameters: "TableCreationParameters",
    },
  },
  { additionalProperties: s.json() },
);
