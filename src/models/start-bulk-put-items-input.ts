import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputS3ConfigurationSchema, type InputS3Configuration } from "./input-s3-configuration.js";
import { outputS3ConfigurationSchema, type OutputS3Configuration } from "./output-s3-configuration.js";
import {
  performanceTierStartBulkPutItemsInputSchema,
  type PerformanceTierStartBulkPutItemsInput,
} from "./performance-tier-start-bulk-put-items-input.js";

export type StartBulkPutItemsInput = {
  /**
   * A unique, case-sensitive identifier that ensures the bulk operation starts no more than one
   * time. During the 8 hours after the initial request, repeated requests that use the same token
   * and parameters return the same bulk operation. If a request reuses the token with different
   * parameters, DynamoDB returns an IdempotentParameterMismatchException. If you omit the token, an
   * Amazon Web Services SDK automatically generates one.
   */
  clientToken?: string;
  inputS3Configuration: InputS3Configuration;
  outputS3Configuration: OutputS3Configuration;
  /** The name or ARN of the existing DynamoDB table that receives the items. */
  tableName: string;
  /**
   * The maximum rate, in write request units per second, at which the bulk operation attempts to
   * write. The value must be at least 1,024. With this setting, you limit only the bulk operation;
   * the table's provisioned or on-demand capacity settings don't change. The actual write rate can
   * be lower.
   */
  maxWriteRequestUnits?: number;
  /**
   * The performance tier for the bulk operation. Valid values are STANDARD and ACCELERATED. If you
   * don't specify a value, the operation uses STANDARD.
   */
  performanceTier?: PerformanceTierStartBulkPutItemsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startBulkPutItemsInputSchema: Schema<StartBulkPutItemsInput> = s.object<StartBulkPutItemsInput>(
  {
    clientToken: s.optional(s.string()),
    inputS3Configuration: inputS3ConfigurationSchema,
    outputS3Configuration: outputS3ConfigurationSchema,
    tableName: s.string(),
    maxWriteRequestUnits: s.optional(s.int()),
    performanceTier: s.optional(s.lazy(() => performanceTierStartBulkPutItemsInputSchema)),
    _keysMap: {
      clientToken: "ClientToken",
      inputS3Configuration: "InputS3Configuration",
      outputS3Configuration: "OutputS3Configuration",
      tableName: "TableName",
      maxWriteRequestUnits: "MaxWriteRequestUnits",
      performanceTier: "PerformanceTier",
    },
  },
  { additionalProperties: s.json() },
);
