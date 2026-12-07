import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDynamoDbBulkOperationApiSchema,
  type StatusAmazonDynamoDbBulkOperationApi,
} from "./status-amazon-dynamo-db-bulk-operation-api.js";

export type DaxSseDescription = {
  /**
   * The current state of server-side encryption: ENABLING - Server-side encryption is being
   * enabled. ENABLED - Server-side encryption is enabled. DISABLING - Server-side encryption is
   * being disabled. DISABLED - Server-side encryption is disabled.
   */
  status?: StatusAmazonDynamoDbBulkOperationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daxSseDescriptionSchema: Schema<DaxSseDescription> = s.object<DaxSseDescription>(
  {
    status: s.optional(s.lazy(() => statusAmazonDynamoDbBulkOperationApiSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
