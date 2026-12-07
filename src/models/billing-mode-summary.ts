import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingModeSchema, type BillingMode } from "./billing-mode.js";

export type BillingModeSummary = {
  /**
   * Controls how you are charged for read and write throughput and how you manage capacity. This
   * setting can be changed later. PROVISIONED - Sets the read/write capacity mode to PROVISIONED.
   * We recommend using PROVISIONED for predictable workloads. PAY_PER_REQUEST - Sets the read/write
   * capacity mode to PAY_PER_REQUEST. We recommend using PAY_PER_REQUEST for unpredictable
   * workloads.
   */
  billingMode?: BillingMode;
  /** Represents the time when PAY_PER_REQUEST was last set as the read/write capacity mode. */
  lastUpdateToPayPerRequestDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingModeSummarySchema: Schema<BillingModeSummary> = s.object<BillingModeSummary>(
  {
    billingMode: s.optional(s.lazy(() => billingModeSchema)),
    lastUpdateToPayPerRequestDateTime: s.optional(s.dateTime()),
    _keysMap: {
      billingMode: "BillingMode",
      lastUpdateToPayPerRequestDateTime: "LastUpdateToPayPerRequestDateTime",
    },
  },
  { additionalProperties: s.json() },
);
