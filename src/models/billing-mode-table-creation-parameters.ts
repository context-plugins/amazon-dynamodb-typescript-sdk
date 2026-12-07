import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode for provisioning the table created as part of the import operation. */
export const BillingModeTableCreationParameters = {
  Provisioned: "PROVISIONED",
  PayPerRequest: "PAY_PER_REQUEST",
} as const;
export type BillingModeTableCreationParameters =
  | (typeof BillingModeTableCreationParameters)[keyof typeof BillingModeTableCreationParameters]
  | (string & {});

export const billingModeTableCreationParametersSchema: EnumSchema<BillingModeTableCreationParameters> =
  s.enumOf<BillingModeTableCreationParameters>(BillingModeTableCreationParameters);
