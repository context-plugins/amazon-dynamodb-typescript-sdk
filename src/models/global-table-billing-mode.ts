import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The billing mode of the global table. If GlobalTableBillingMode is not specified, the global
 * table defaults to PROVISIONED capacity billing mode. PROVISIONED - We recommend using PROVISIONED
 * for predictable workloads. PROVISIONED sets the billing mode to Provisioned capacity mode.
 * PAY_PER_REQUEST - We recommend using PAY_PER_REQUEST for unpredictable workloads. PAY_PER_REQUEST
 * sets the billing mode to On-demand capacity mode.
 */
export const GlobalTableBillingMode = {
  Provisioned: "PROVISIONED",
  PayPerRequest: "PAY_PER_REQUEST",
} as const;
export type GlobalTableBillingMode =
  | (typeof GlobalTableBillingMode)[keyof typeof GlobalTableBillingMode]
  | (string & {});

export const globalTableBillingModeSchema: EnumSchema<GlobalTableBillingMode> =
  s.enumOf<GlobalTableBillingMode>(GlobalTableBillingMode);
