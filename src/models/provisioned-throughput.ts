import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionedThroughput = {
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException. For more information, see Specifying Read and Write Requirements in the
   * Amazon DynamoDB Developer Guide. If read/write capacity mode is PAY_PER_REQUEST the value is
   * set to 0.
   */
  readCapacityUnits: number;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   * For more information, see Specifying Read and Write Requirements in the Amazon DynamoDB
   * Developer Guide. If read/write capacity mode is PAY_PER_REQUEST the value is set to 0.
   */
  writeCapacityUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedThroughputSchema: Schema<ProvisionedThroughput> = s.object<ProvisionedThroughput>(
  {
    readCapacityUnits: s.int(),
    writeCapacityUnits: s.int(),
    _keysMap: {
      readCapacityUnits: "ReadCapacityUnits",
      writeCapacityUnits: "WriteCapacityUnits",
    },
  },
  { additionalProperties: s.json() },
);
