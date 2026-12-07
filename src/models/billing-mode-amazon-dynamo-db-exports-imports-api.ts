import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode for provisioning the table created as part of the import operation. */
export const BillingModeAmazonDynamoDbExportsImportsApi = {
  Provisioned: "PROVISIONED",
  PayPerRequest: "PAY_PER_REQUEST",
} as const;
export type BillingModeAmazonDynamoDbExportsImportsApi =
  | (typeof BillingModeAmazonDynamoDbExportsImportsApi)[keyof typeof BillingModeAmazonDynamoDbExportsImportsApi]
  | (string & {});

export const billingModeAmazonDynamoDbExportsImportsApiSchema: EnumSchema<BillingModeAmazonDynamoDbExportsImportsApi> =
  s.enumOf<BillingModeAmazonDynamoDbExportsImportsApi>(BillingModeAmazonDynamoDbExportsImportsApi);
