import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingReason = {
  /**
   * The reason for throttling. The throttling reason follows a specific format:
   * ResourceType+OperationType+LimitType: Resource Type (What is being throttled): Table or Index
   * Operation Type (What kind of operation): Read or Write Limit Type (Why the throttling
   * occurred): ProvisionedThroughputExceeded: The request rate is exceeding the provisioned
   * throughput capacity (read or write capacity units) configured for a table or a global secondary
   * index (GSI) in provisioned capacity mode. AccountLimitExceeded: The request rate has caused a
   * table or global secondary index (GSI) in on-demand mode to exceed
   */
  reason?: string;
  /**
   * The Amazon Resource Name (ARN) of the DynamoDB table or index that experienced the throttling
   * event.
   */
  resource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingReasonSchema: Schema<ThrottlingReason> = s.object<ThrottlingReason>(
  {
    reason: s.optional(s.string()),
    resource: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
