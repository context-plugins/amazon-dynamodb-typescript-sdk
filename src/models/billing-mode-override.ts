import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode of the restored table. */
export const BillingModeOverride = {
  Provisioned: "PROVISIONED",
  PayPerRequest: "PAY_PER_REQUEST",
} as const;
export type BillingModeOverride =
  | (typeof BillingModeOverride)[keyof typeof BillingModeOverride]
  | (string & {});

export const billingModeOverrideSchema: EnumSchema<BillingModeOverride> =
  s.enumOf<BillingModeOverride>(BillingModeOverride);
