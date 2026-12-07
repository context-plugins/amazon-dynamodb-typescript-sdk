import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls how you are charged for read and write throughput and how you manage capacity. This
 * setting can be changed later. PROVISIONED - Sets the read/write capacity mode to PROVISIONED. We
 * recommend using PROVISIONED for predictable workloads. PAY_PER_REQUEST - Sets the read/write
 * capacity mode to PAY_PER_REQUEST. We recommend using PAY_PER_REQUEST for unpredictable workloads.
 */
export const BillingMode = {
  Provisioned: "PROVISIONED",
  PayPerRequest: "PAY_PER_REQUEST",
} as const;
export type BillingMode = (typeof BillingMode)[keyof typeof BillingMode] | (string & {});

export const billingModeSchema: EnumSchema<BillingMode> = s.enumOf<BillingMode>(BillingMode);
