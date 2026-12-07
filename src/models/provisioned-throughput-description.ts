import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionedThroughputDescription = {
  /** The date and time of the last provisioned throughput increase for this table. */
  lastIncreaseDateTime?: Date;
  /** The date and time of the last provisioned throughput decrease for this table. */
  lastDecreaseDateTime?: Date;
  /**
   * The number of provisioned throughput decreases for this table during this UTC calendar day. For
   * current maximums on provisioned throughput decreases, see Service, Account, and Table Quotas in
   * the Amazon DynamoDB Developer Guide.
   */
  numberOfDecreasesToday?: number;
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException. Eventually consistent reads require less effort than strongly consistent
   * reads, so a setting of 50 ReadCapacityUnits per second provides 100 eventually consistent
   * ReadCapacityUnits per second. For a table or global secondary index that uses on-demand
   * capacity mode (PAY_PER_REQUEST), this value is 0, because on-demand mode does not use
   * provisioned throughput.
   */
  readCapacityUnits?: number;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   * For a table or global secondary index that uses on-demand capacity mode (PAY_PER_REQUEST), this
   * value is 0, because on-demand mode does not use provisioned throughput.
   */
  writeCapacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedThroughputDescriptionSchema: Schema<ProvisionedThroughputDescription> =
  s.object<ProvisionedThroughputDescription>(
    {
      lastIncreaseDateTime: s.optional(s.dateTime()),
      lastDecreaseDateTime: s.optional(s.dateTime()),
      numberOfDecreasesToday: s.optional(s.int()),
      readCapacityUnits: s.optional(s.int()),
      writeCapacityUnits: s.optional(s.int()),
      _keysMap: {
        lastIncreaseDateTime: "LastIncreaseDateTime",
        lastDecreaseDateTime: "LastDecreaseDateTime",
        numberOfDecreasesToday: "NumberOfDecreasesToday",
        readCapacityUnits: "ReadCapacityUnits",
        writeCapacityUnits: "WriteCapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
