import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of server-side encryption: ENABLING - Server-side encryption is being enabled.
 * ENABLED - Server-side encryption is enabled. DISABLING - Server-side encryption is being
 * disabled. DISABLED - Server-side encryption is disabled.
 */
export const StatusAmazonDynamoDbBulkOperationApi = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonDynamoDbBulkOperationApi =
  | (typeof StatusAmazonDynamoDbBulkOperationApi)[keyof typeof StatusAmazonDynamoDbBulkOperationApi]
  | (string & {});

export const statusAmazonDynamoDbBulkOperationApiSchema: EnumSchema<StatusAmazonDynamoDbBulkOperationApi> =
  s.enumOf<StatusAmazonDynamoDbBulkOperationApi>(StatusAmazonDynamoDbBulkOperationApi);
